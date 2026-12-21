import { RenderMode, ServerRoute } from '@angular/ssr';

// Both pages are built ahead of time into static HTML: / and /ar.
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'ar', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Prerender },
];
