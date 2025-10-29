import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
// Importamos lo necesario para Reactive Forms
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../core/auth/auth';

@Component({
  selector: 'app-login',
  imports: [
    RouterLink,
    ReactiveFormsModule 
  ],
  template: `
  
    <div class="login-container">
      <form class="login-form" [formGroup]="form" (ngSubmit)="onSubmit()">
        <h2>Iniciar Sesión</h2>

        @if (errorMessage()) {
          <div class="error-banner">
            {{ errorMessage() }}
          </div>
        }

                <div class="form-group">
          <label for="correo">Correo Electrónico</label>
          <input 
            id="correo" 
            type="email" 
            formControlName="correo"
            [class.invalid]="correo.invalid && correo.touched">           @if (correo.invalid && correo.touched) {             <small class="error-text">
              @if (correo.hasError('required')) {                 El correo es obligatorio.
              }
              @if (correo.hasError('email')) {                 Debe ser un correo válido.
              }
            </small>
          }
        </div>

                <div class="form-group">
          <label for="contraseña">Contraseña</label>           <input 
            id="contraseña"             type="password" 
            formControlName="contraseña"             [class.invalid]="pw.invalid && pw.touched">           @if (pw.invalid && pw.touched) {             <small class="error-text">La contraseña es obligatoria.</small>           }
        </div>

        <button 
          type="submit" 
          class="btn-submit" 
          [disabled]="form.invalid || isLoading()">
                    @if (isLoading()) {
            <span>Cargando...</span>
          } @else {
            <span>Ingresar</span>
          }
        </button>
        <p class="register-link">
              ¿No tienes cuenta? <a [routerLink]="['/registro']">Regístrate</a>
        </p>
      </form>
    </div>
  `,
  // ⬇️ Estilos CSS ⬇️
  styles: [
    `
    .login-container {
      max-width: 400px;
      margin: 3rem auto;
      padding: 2rem;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }
    .login-form h2 {
      text-align: center;
      color: #333;
      margin-bottom: 1.5rem;
    }
    .form-group {
      display: flex;
      flex-direction: column;
      margin-bottom: 1.25rem;
    }
    .form-group label {
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #555;
    }
    .form-group input {
      padding: 0.75rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 1rem;
    }
    /* Estilo para inputs inválidos */
    .form-group input.invalid {
      border-color: #e74c3c;
      background-color: #fff9f9;
    }
    .error-text {
      color: #e74c3c;
      font-size: 0.85rem;
      margin-top: 0.25rem;
    }
    /* Banner de error de login */
    .error-banner {
      background-color: #fdeded;
      color: #e74c3c;
      border: 1px solid #e74c3c;
      padding: 0.75rem;
      border-radius: 4px;
      margin-bottom: 1rem;
      text-align: center;
    }
    .btn-submit {
      width: 100%;
      padding: 0.85rem;
      background-color: #0056b3;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: background-color 0.2s;
    }
    .btn-submit:hover {
      background-color: #004494;
    }
    .btn-submit:disabled {
      background-color: #aaa;
      cursor: not-allowed;
    }
      .register-link {
          text-align: center;
          margin-top: 1.5rem;
          font-size: 0.9rem;
        }
        .register-link a {
          color: #0056b3;
          font-weight: 500;
          text-decoration: none;
        }
        .register-link a:hover {
          text-decoration: underline;
        }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  #fb = inject(FormBuilder);
  #authService = inject(AuthService);
  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly form = this.#fb.group({
    correo: ['', [Validators.required, Validators.email]],
    contraseña: ['', [Validators.required]] 
  });

  get correo() { return this.form.controls.correo; }
  get pw() { return this.form.controls.contraseña; } 
  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isLoading.set(true);
    this.errorMessage.set(null);
    const credentials = this.form.getRawValue();

    this.#authService.login(credentials).subscribe(response => {
      this.isLoading.set(false);

      if (!response) {
        this.errorMessage.set('Correo o contraseña incorrectos.'); 
      }
    });
  }
}