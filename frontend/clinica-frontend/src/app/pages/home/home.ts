import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  // standalone: true (default)
  imports: [],
  template: `
    <section class="welcome-section">
      <h2>{{ welcomeMessage() }}</h2>
      <p>Bienvenido al panel de administración de ClínicaVital.</p>
      <button class="login-btn" (click)="goToLogin()">Ir al Login</button>
    </section>
  `,
  styles: [
    `
    .welcome-section {
      padding: 2rem;
      background-color: #f9f9f9;
      border-radius: 8px;
      text-align: center;
    }
    
    .login-btn {
      margin-top: 1.5rem;
      padding: 0.75rem 2rem;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }
    
    .login-btn:hover {
      background-color: #0056b3;
    }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  readonly welcomeMessage = signal('Panel de Control');
  
  constructor(private router: Router) {}
  
  goToLogin() {
    this.router.navigate(['/login']);
  }
}