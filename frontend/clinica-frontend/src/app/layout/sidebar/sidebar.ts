import { Component, ChangeDetectionStrategy, inject } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/auth/auth';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],

  template: `
    <aside class="sidebar">
      <div class="sidebar-header">
        @if (usuario()) {
          <span class="welcome-user">¡Hola, {{ usuario()?.nombre }}!</span>
        } @else {
          <span class="logo">ClínicaVital</span>
        }
      </div>

      <nav class="sidebar-nav">
        <h2>Opciones</h2>
        <a [routerLink]="['/']" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
          <i class="bi bi-house-fill"></i> Inicio
        </a>
        <a [routerLink]="['/agregar-mascota']" routerLinkActive="active">
          <i class="bi bi-plus-circle-fill"></i> Agregar Mascota
        </a>
        <a [routerLink]="['/ver-mascotas']" routerLinkActive="active">
          <i class="bi bi-eye-fill"></i> Ver Mascotas
        </a>
        <a [routerLink]="['/agendar-cita']" routerLinkActive="active">
          <i class="bi bi-calendar-plus-fill"></i> Agendar Cita
        </a>
        <a [routerLink]="['/ver-citas']" routerLinkActive="active">
          <i class="bi bi-calendar-check-fill"></i> Ver Citas
        </a>
        <a [routerLink]="['/editar-perfil']" routerLinkActive="active">
          <i class="bi bi-person-fill"></i> Editar Perfil
        </a>

        <button class="btn-logout" (click)="onLogout()">
          <i class="bi bi-box-arrow-left"></i> Cerrar Sesión
        </button>
      </nav>
    </aside>
  `,

  styles: [
    `
    /* Importamos iconos de Bootstrap (requiere internet) */
    @import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css");

    :host {
      display: block;
      height: 100vh; /* Ocupa toda la altura */
    }

    .sidebar {
      width: 250px;
      background-color: #e8f4fd; /* Azul muy claro */
      padding: 20px;
      box-shadow: 2px 0 5px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .sidebar-header {
      text-align: center;
      padding-bottom: 20px;
      border-bottom: 1px solid #d0e8fa;
    }
    .welcome-user {
      font-size: 1.1rem;
      font-weight: 500;
      color: #357abd;
    }
    .logo {
      font-size: 1.5rem;
      font-weight: bold;
      color: #4a90e2;
    }

    .sidebar-nav h2 {
      margin-top: 20px;
      margin-bottom: 15px;
      color: #4a90e2;
    }

    .sidebar-nav a, .btn-logout {
      display: flex;
      align-items: center;
      width: 100%;
      padding: 15px;
      margin-bottom: 10px;
      background-color: #4a90e2;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 16px;
      text-decoration: none;
      transition: background-color 0.3s;
    }

    .sidebar-nav a:hover, .btn-logout:hover {
      background-color: #357abd;
    }

    /* Estilo para el enlace activo */
    .sidebar-nav a.active {
      background-color: #357abd;
      font-weight: bold;
    }

    .sidebar-nav i {
      margin-right: 10px;
      font-size: 1.1rem;
    }

    .btn-logout {
      margin-top: auto; /* Empuja el botón al final */
      background-color: #e74c3c; /* Color rojo para logout */
    }
    .btn-logout:hover {
      background-color: #c0392b;
    }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  #authService = inject(AuthService);
  readonly usuario = this.#authService.currentUser;
  onLogout(): void {
    this.#authService.logout();
  }
}