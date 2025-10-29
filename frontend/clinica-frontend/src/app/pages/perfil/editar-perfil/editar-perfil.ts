import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth';
import { UsuarioService, UpdateUserPayload, UpdateUserResponse } from '../../../core/user/user';
import { Usuario } from '../../../core/auth/user.model';

@Component({
  selector: 'app-editar-perfil',
  imports: [ReactiveFormsModule],
  template: `
    <h2>Editar Perfil</h2>
    <p class="subtitle">Actualiza tu información personal.</p>

    @if (!isLoading() && form) {
      <form class="profile-form" [formGroup]="form" (ngSubmit)="onSubmit()">

        @if (errorMessage()) {
          <div class="error-banner">{{ errorMessage() }}</div>
        }
        @if (successMessage()) {
          <div class="success-banner">{{ successMessage() }}</div>
        }

        <div class="form-group">
          <label for="nombre">Nombre Completo:</label>
          <input type="text" id="nombre" formControlName="nombre">
          @if (form.controls.nombre.invalid && form.controls.nombre.touched) {
            <small class="error-text">
              @if (form.controls.nombre.hasError('required')) {
                El nombre es obligatorio.
              }
              @if (form.controls.nombre.hasError('pattern')) {
                El nombre solo debe contener letras y espacios.
              }
            </small>
          }
        </div>

        <div class="form-group">
          <label for="correo">Correo Electrónico:</label>
          <input type="email" id="correo" formControlName="correo">
          @if (form.controls.correo.invalid && form.controls.correo.touched) {
            <small class="error-text">
              @if (form.controls.correo.hasError('required')) {
                El correo es obligatorio.
              }
              @if (form.controls.correo.hasError('email')) {
                Debe ser un correo válido.
              }
            </small>
          }
        </div>

        <div class="form-group">
          <label for="especialidad">Especialidad:</label>
          <input type="text" id="especialidad" formControlName="especialidad">
          @if (form.controls.especialidad.invalid && form.controls.especialidad.touched) {
            <small class="error-text">La especialidad es obligatoria.</small>
          }
        </div>

        <div class="form-group">
          <button type="submit" [disabled]="form.invalid || isLoading()">
            @if (isLoading()) {
              <span>Guardando...</span>
            } @else {
              <span>Guardar Cambios</span>
            }
          </button>
        </div>
      </form>
    } @else {
      <div class="loading-state">Cargando perfil...</div>
    }
  `,
  styles: [`
    /* Contenedor general */
    :host {
      display: block;
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    h2 {
      color: #4a90e2;
      margin-bottom: 10px;
      text-align: center;
      font-size: 1.8rem;
    }

    .subtitle {
      color: #666;
      text-align: center;
      margin-top: 0;
      margin-bottom: 30px;
      font-size: 1rem;
    }

    .profile-form {
      background-color: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
      max-width: 600px;
      margin: 0 auto;
    }

    .form-group {
      margin-bottom: 20px;
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: #333;
      font-size: 1rem;
    }

    .form-group input {
      width: 100%;
      padding: 12px;
      border: 1px solid #ccc;
      border-radius: 5px;
      box-sizing: border-box;
      background-color: #fff;
      font-family: Arial, sans-serif;
      font-size: 14px;
      color: #333;
      transition: border-color 0.3s, box-shadow 0.3s;
    }

    .form-group input:focus {
      outline: none;
      border-color: #4a90e2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
    }

    .form-group input::placeholder {
      color: #999;
      font-style: italic;
    }

    /* Estilos específicos para email */
    .form-group input[type="email"] {
      text-transform: lowercase;
    }

    .form-group button {
      width: 100%;
      background-color: #4a90e2;
      color: white;
      padding: 14px 20px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: background-color 0.3s, transform 0.1s;
      margin-top: 10px;
    }

    .form-group button:hover:not(:disabled) {
      background-color: #357abd;
      transform: translateY(-1px);
    }

    .form-group button:active:not(:disabled) {
      transform: translateY(0);
    }

    .form-group button:disabled {
      background-color: #aaa;
      cursor: not-allowed;
      opacity: 0.6;
    }

    .error-text {
      color: #e74c3c;
      font-size: 0.85rem;
      margin-top: 5px;
      display: block;
    }

    .error-banner,
    .success-banner {
      padding: 12px 15px;
      border-radius: 5px;
      margin-bottom: 20px;
      text-align: center;
      font-weight: 500;
      animation: slideDown 0.3s ease-out;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .error-banner {
      background-color: #fdeded;
      color: #e74c3c;
      border: 1px solid #e74c3c;
    }

    .success-banner {
      background-color: #e6f7ec;
      color: #28a745;
      border: 1px solid #28a745;
    }

    /* Estado de carga */
    .loading-state {
      text-align: center;
      padding: 3rem;
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
      max-width: 600px;
      margin: 0 auto;
    }

    .loading-state p {
      font-size: 1.1rem;
      color: #555;
      margin: 0;
    }

    /* Spinner de carga */
    .spinner {
      width: 50px;
      height: 50px;
      margin: 0 auto 20px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid #4a90e2;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    /* Responsive */
    @media (max-width: 600px) {
      :host {
        padding: 10px;
      }

      .profile-form {
        padding: 20px 15px;
      }

      h2 {
        font-size: 1.5rem;
      }

      .subtitle {
        font-size: 0.9rem;
        margin-bottom: 20px;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditarPerfilComponent implements OnInit {

  #fb = inject(NonNullableFormBuilder);
  #authService = inject(AuthService);
  #usuarioService = inject(UsuarioService);

  readonly isLoading = signal(true); 
  readonly errorMessage = signal<string | null>(null);
  readonly successMessage = signal<string | null>(null);

  #userId: number | null = null;

  readonly textOnlyRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

  readonly form = this.#fb.group({
    nombre: ['', [Validators.required, Validators.pattern(this.textOnlyRegex)]],
    correo: ['', [Validators.required, Validators.email]],
    especialidad: ['', [Validators.required]] 
  });

  ngOnInit(): void {
    const currentUser = this.#authService.currentUser();
    if (currentUser) {
      this.#userId = currentUser.id;
      this.loadUserData(this.#userId);
    } else {
      this.errorMessage.set('Error: No se pudo identificar al usuario.');
      this.isLoading.set(false);
    }
  }

  loadUserData(id: number): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.#usuarioService.getUsuarioPorId(id).subscribe({
      next: (user) => {
        this.form.patchValue({
          nombre: user.nombre,
          correo: user.correo,
          especialidad: user.especialidad
        });
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set('Error al cargar los datos de tu perfil.');
        this.isLoading.set(false);
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid || !this.#userId) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.successMessage.set(null);

    const payload = this.form.getRawValue() as UpdateUserPayload;

    this.#usuarioService.updateUsuario(this.#userId, payload).subscribe({
      next: (response) => { 
        
        const updatedUser = response.usuario; 
        this.form.patchValue(updatedUser);
        
        this.#authService.updateCurrentUser(updatedUser); 
        
        this.isLoading.set(false);
        this.successMessage.set(response.message); 
      },
      error: (err) => {
      }
    });
  }
}