import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'booking',
    loadChildren: () => import('./features/checkout/checkout.routes').then((module) => module.CHECKOUT_ROUTES)
  },
  {
    path: '',
    loadChildren: () => import('./features/home/home.routes').then((module) => module.HOME_ROUTES)
  },
  { path: '**', redirectTo: '' }
];
