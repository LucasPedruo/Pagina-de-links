import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'sobre',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'newletter',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'newsletter',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'clube-da-luta',
    renderMode: RenderMode.Client,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
