import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthDemoService } from '../../core/services/auth-demo.service';

@Component({
  selector: 'app-architecture-lab',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './architecture-lab.html',
  styleUrl: './architecture-lab.css'
})
export class ArchitectureLab {
  readonly authDemo = inject(AuthDemoService);

  readonly decisions = [
    {
      title: 'Estado Reactivo sin Mutaciones (Angular Signals + Computed)',
      context: 'Filtros de proyectos, búsqueda y estado del modal',
      rationale:
        'Evita suscripciones manuales innecesarias para estado síncrono de UI y recalcula listas derivadas de forma predecible.'
    },
    {
      title: 'Separación por Dominio y Rutas Protegidas (CanActivateFn)',
      context: 'Estructura core/, shared/, features/ y guard funcional',
      rationale:
        'Aísla modelos, servicios y guards en core/, reutiliza componentes visuales en shared/ y carga vistas bajo demanda.'
    },
    {
      title: 'Offline-First y Trazabilidad en Tiempo Real',
      context: 'Control de Transferencias (PWA) y Rivson Smart Menú QR',
      rationale:
        'Adapta la persistencia y el flujo de datos al entorno real: continuidad sin red en campo y sincronización inmediata por mesa/rol.'
    }
  ];
}