import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ToastService } from '../../core/services/toast.service';
import { ProjectCategory, ProjectItem } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  readonly portfolio = inject(PortfolioService);
  private readonly toast = inject(ToastService);

  private readonly FORMSPREE_ENDPOINT = 'https://formspree.io/f/xgayeqjo';

  readonly contactName = signal('');
  readonly contactEmail = signal('');
  readonly contactMessage = signal('');
  readonly isSending = signal(false);

  onCategorySelect(category: ProjectCategory): void {
    this.portfolio.setCategory(category);
  }

  onSearchChange(value: string): void {
    this.portfolio.setSearchQuery(value);
  }

  openCase(project: ProjectItem): void {
    this.portfolio.openProjectModal(project);
  }

  async submitContact(event: Event): Promise<void> {
    event.preventDefault();

    if (this.isSending()) return;

    const name = this.contactName().trim();
    const email = this.contactEmail().trim();
    const message = this.contactMessage().trim();

    if (!name || !email || !message) {
      this.toast.show(
        'Completa los campos',
        'Ingresa tu nombre, correo y mensaje antes de enviar.',
        'warning'
      );
      return;
    }

    this.isSending.set(true);

    try {
      const response = await fetch(this.FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          nombre: name,
          email: email,
          mensaje: message,
          origen: 'Portafolio Gicson Rivas'
        })
      });

      if (!response.ok) {
        throw new Error('No se pudo procesar el envío');
      }

      this.toast.show(
        '¡Mensaje enviado!',
        `Gracias ${name}, recibí tu mensaje en mi bandeja y te responderé a la brevedad.`,
        'success'
      );

      this.contactName.set('');
      this.contactEmail.set('');
      this.contactMessage.set('');
    } catch {
      this.toast.show(
        'Error al enviar',
        `No se pudo enviar desde el formulario. Escríbeme directo a ${this.portfolio.profile.email}.`,
        'error'
      );
    } finally {
      this.isSending.set(false);
    }
  }
}