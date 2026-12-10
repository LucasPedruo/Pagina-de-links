import { Routes } from '@angular/router';

import { clubeLutaGuard } from './core/guards/clube-luta.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'hackathon',
    loadComponent: () =>
      import('./features/hackathon/hackathon-redirect.component').then(
        (m) => m.HackathonRedirectComponent,
      ),
  },
  {
    path: 'websummit',
    loadComponent: () =>
      import('./features/websummit/websummit-redirect.component').then(
        (m) => m.WebsummitRedirectComponent,
      ),
  },
  {
    path: 'newletter',
    loadComponent: () =>
      import('./features/newsletter/newsletter-redirect.component').then(
        (m) => m.NewsletterRedirectComponent,
      ),
  },
  {
    path: 'newsletter',
    loadComponent: () =>
      import('./features/newsletter/newsletter-redirect.component').then(
        (m) => m.NewsletterRedirectComponent,
      ),
  },
  {
    path: 'home',
    redirectTo: '',
    pathMatch: 'full',
  },
  {
    path: 'sobre',
    loadComponent: () => import('./features/sobre/sobre.component').then((m) => m.SobreComponent),
  },
  {
    path: 'grupos',
    loadComponent: () =>
      import('./features/grupos/grupos.component').then((m) => m.GruposComponent),
  },
  {
    path: 'clube-da-luta',
    canActivate: [clubeLutaGuard],
    loadComponent: () =>
      import('./features/clube-luta/clube-luta.component').then((m) => m.ClubeLutaComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
