import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class AuthDemoService {
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  private readonly _isTechLeadMode = signal<boolean>(false);
  readonly isTechLeadMode = this._isTechLeadMode.asReadonly();

  activateTechLeadAccess(): void {
    this._isTechLeadMode.set(true);
    this.toast.show(
      'Modo Tech Lead activado',
      'Acceso desbloqueado a patrones de arquitectura, código Java/Angular y métricas.',
      'success'
    );
    this.router.navigate(['/arquitectura']);
  }

  logoutTechLeadMode(): void {
    this._isTechLeadMode.set(false);
    this.toast.show('Sesión cerrada', 'Volviste a la vista pública del portafolio.', 'info');
    this.router.navigate(['/']);
  }
}