import { Component, DOCUMENT, ElementRef, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CONTENT, CV_FILE, Certificate, Filter, GITHUB_REPOS, Lang } from '../content/content';
import { CountUp, Reveal } from '../motion/motion';

interface Token {
  cls: string;
  text: string;
}

const TOKEN_CLASS: Record<string, string> = { k: 'c-kw', s: 'c-str', n: 'c-num', t: '' };

@Component({
  selector: 'app-home',
  imports: [RouterLink, Reveal, CountUp],
  templateUrl: './home.html',
})
export class Home {
  /** Set from the route's data (see app.routes.ts). */
  readonly lang = input<Lang>('en');

  protected readonly c = computed(() => CONTENT[this.lang()]);
  protected readonly repos = GITHUB_REPOS;
  protected readonly cvFile = CV_FILE;

  /** The certificate shown full size in the dialog. */
  protected readonly cert = signal<Certificate | null>(null);
  private readonly certDialog = viewChild.required<ElementRef<HTMLDialogElement>>('certDialog');
  protected openCert(c: Certificate): void {
    this.cert.set(c);
    this.certDialog().nativeElement.showModal();
  }

  /** "More projects" filter. */
  protected readonly filter = signal<Filter>('all');
  protected readonly filterKeys: Filter[] = ['all', 'app', 'store', 'clinic'];
  protected readonly moreShown = computed(() => {
    const f = this.filter();
    const all = this.c().more.projects;
    return f === 'all' ? all : all.filter((p) => p.category === f);
  });
  protected selectFilter(f: Filter, event: Event): void {
    this.filter.set(f);
    // On phones the filter row scrolls sideways: bring the tapped button fully into view.
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    (event.currentTarget as HTMLElement).scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  }
  protected count(f: Filter): number {
    const all = this.c().more.projects;
    return f === 'all' ? all.length : all.filter((p) => p.category === f).length;
  }
  protected readonly codeLines = computed<Token[][]>(() =>
    this.c().code.map((line) =>
      line.map((tok) => {
        const i = tok.indexOf(':');
        return { cls: TOKEN_CLASS[tok.slice(0, i)] ?? '', text: tok.slice(i + 1) };
      }),
    ),
  );

  constructor() {
    const doc = inject(DOCUMENT);
    const title = inject(Title);
    const meta = inject(Meta);

    effect(() => {
      const c = this.c();
      const html = doc.documentElement;
      html.lang = c.lang;
      html.dir = c.dir;

      title.setTitle(c.meta.title);
      meta.updateTag({ name: 'description', content: c.meta.description });
      meta.updateTag({ property: 'og:title', content: c.meta.title });
      meta.updateTag({ property: 'og:description', content: c.meta.description });
      meta.updateTag({ property: 'og:locale', content: c.lang === 'ar' ? 'ar_EG' : 'en_US' });

      // hreflang alternates, so search engines pair the two languages.
      doc.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((l) => l.remove());
      for (const [hreflang, href] of [
        ['en', '/'],
        ['ar', '/ar'],
        ['x-default', '/'],
      ]) {
        const link = doc.createElement('link');
        link.rel = 'alternate';
        link.hreflang = hreflang;
        link.href = href;
        doc.head.appendChild(link);
      }
    });
  }
}
