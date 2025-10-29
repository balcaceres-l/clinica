import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/auth/auth';
import { SidebarComponent } from '../../layout/sidebar/sidebar';

@Component({
  selector: 'app-dashboard-layout',
  
  imports: [RouterOutlet, SidebarComponent],
  template: `
    <div class="container">
      <app-sidebar />

      <main class="main-content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [
    `
      /* Estilos para el layout principal */
      .container {
        display: flex;
        /* Restamos el alto del header (si tuvieras uno) */
        /* Como no hay header, usamos 100vh */
        height: 100vh;
      }
      
      .main-content {
        flex: 1;
        padding: 20px;
        overflow-y: auto; /* Permite scroll vertical */
        background-color: #f0f8ff; /* Azul claro */
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardLayoutComponent {

  #authService = inject(AuthService);
  onLogout(): void {
    this.#authService.logout();
  }
}