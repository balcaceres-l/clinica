import { Component, ChangeDetectionStrategy } from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',

  imports: [RouterLink], 
  template: `
    <header class="header-container">
      <nav class="nav-content">
        <a class="logo" [routerLink]="['/']">ClínicaVital</a>

        <ul class="nav-links">
          <li><a [routerLink]="['/']">Inicio</a></li>
          </ul>
      </nav>
    </header>
  `,
  styles: [
    `
    :host {
      display: block;
      background-color: #fff;
      border-bottom: 1px solid #e0e0e0;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    .nav-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
      height: 60px;
    }
    .logo {
      font-size: 1.5rem;
      font-weight: bold;
      color: var(--color-primary, #0056b3);
      text-decoration: none;
    }
    .nav-links {
      display: flex;
      gap: 1.5rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .nav-links a {
      text-decoration: none;
      color: #333;
      font-weight: 500;
      transition: color 0.2s;
    }
    .nav-links a:hover {
      color: var(--color-primary, #0056b3);
    }
    `
  ],
  
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {}