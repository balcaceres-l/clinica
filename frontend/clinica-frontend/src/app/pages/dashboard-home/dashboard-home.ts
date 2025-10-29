import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-dashboard-home',
  imports: [],
  template: `
    <div class="welcome">
        <h2>¡Bienvenido a tu panel de Veterinaria Amigos Peludos!</h2>
        <p>Selecciona una opción del menú lateral para gestionar tus mascotas y citas.</p>
    </div>
  `,
  styles: [
    `
    .welcome {
        text-align: center;
        margin-bottom: 20px;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardHomeComponent {}