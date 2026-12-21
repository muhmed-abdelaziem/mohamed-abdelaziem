import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/** True when the visitor asked the system for less motion. Browser only. */
export function prefersReducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Fades and lifts an element in the first time it scrolls into view.
 * Content is visible in the prerendered HTML and without JavaScript; the
 * hidden start state is only applied in the browser, to elements still
 * below the fold, and never when reduced motion is on.
 */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  /** Stagger position inside a group (0, 1, 2…). */
  readonly appReveal = input<number | ''>('');

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (prefersReducedMotion() || typeof IntersectionObserver !== 'function') return;
      const rect = el.getBoundingClientRect();
      if (rect.top < innerHeight * 0.92) return; // already on screen: leave it be

      const i = Number(this.appReveal()) || 0;
      el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 90}ms`);
      el.classList.add('reveal');

      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            el.classList.add('is-in');
            io.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
      );
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}

/**
 * Counts a number up from 0 when it scrolls into view. The prerendered HTML
 * already holds the final value; with reduced motion it simply stays there.
 */
@Directive({ selector: '[appCountUp]' })
export class CountUp {
  readonly appCountUp = input.required<number>();
  readonly prefix = input('');
  readonly suffix = input('');

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (prefersReducedMotion() || typeof IntersectionObserver !== 'function') return;
      const target = this.appCountUp();
      const fmt = (n: number) => `${this.prefix()}${n}${this.suffix()}`;
      let raf = 0;

      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          const start = performance.now();
          const duration = 900 + target * 40;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = fmt(Math.round(eased * target));
            if (t < 1) raf = requestAnimationFrame(tick);
          };
          el.textContent = fmt(0);
          raf = requestAnimationFrame(tick);
        },
        { threshold: 0.6 },
      );
      io.observe(el);
      // If reduced motion is switched on mid-count, jump straight to the end.
      const mq = matchMedia('(prefers-reduced-motion: reduce)');
      const onChange = () => {
        if (!mq.matches) return;
        io.disconnect();
        cancelAnimationFrame(raf);
        el.textContent = fmt(target);
      };
      mq.addEventListener('change', onChange);
      destroyRef.onDestroy(() => {
        mq.removeEventListener('change', onChange);
        io.disconnect();
        cancelAnimationFrame(raf);
        el.textContent = fmt(target);
      });
    });
  }
}
