import { Component, computed, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PortfolioService } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  templateUrl: './project-modal.html',
  styleUrl: './project-modal.css'
})
export class ProjectModal {
  readonly portfolio = inject(PortfolioService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly safeEmbedUrl = computed<SafeResourceUrl | null>(() => {
    const project = this.portfolio.activeProject();
    if (!project?.youtubeId) return null;
    const url = `https://www.youtube.com/embed/${project.youtubeId}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  close(): void {
    this.portfolio.closeProjectModal();
  }
}