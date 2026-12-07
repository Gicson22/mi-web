import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthDemoService } from '../services/auth-demo.service';
import { ToastService } from '../services/toast.service';

export const techLeadGuard: CanActivateFn = () => {
  const authDemo = inject(AuthDemoService);
  const router = inject(Router);
  const toast = inject(ToastService);

  if (authDemo.isTechLeadMode()) {
    return true;
  }

  toast.show(
    'Ruta protegida (CanActivateFn)',
    'Activa el "Modo Tech Lead" desde la barra superior para ver la arquitectura interna.',
    'warning'
  );

  return router.createUrlTree(['/']);
};