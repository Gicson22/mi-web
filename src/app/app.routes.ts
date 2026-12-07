import { Routes } from '@angular/router';
import { techLeadGuard } from './core/guards/tech-lead-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home)
  },
  {
    path: 'arquitectura',
    canActivate: [techLeadGuard],
    loadComponent: () =>
      import('./features/architecture-lab/architecture-lab').then((m) => m.ArchitectureLab)
  },
  {
    path: '**',
    redirectTo: ''
  }
];