import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthDemoService } from '../../../core/services/auth-demo.service';
import { PortfolioService } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  readonly portfolio = inject(PortfolioService);
  readonly authDemo = inject(AuthDemoService);

  toggleTechLeadMode(): void {
    if (this.authDemo.isTechLeadMode()) {
      this.authDemo.logoutTechLeadMode();
    } else {
      this.authDemo.activateTechLeadAccess();
    }
  }
}