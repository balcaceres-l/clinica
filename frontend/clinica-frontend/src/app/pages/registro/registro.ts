import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { 
  FormGroup, 
  ReactiveFormsModule, 
  NonNullableFormBuilder, 
  Validators, 
  AbstractControl 
} from '@angular/forms';
import { AuthService } from '../../core/auth/auth'; 
function passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
  const contraseña = control.get('contraseña'); 
  const confirmarContraseña = control.get('confirmarContraseña'); 
  if (contraseña?.pristine || confirmarContraseña?.pristine) {
    return null;
  }
  return contraseña && confirmarContraseña && contraseña.value !== confirmarContraseña.value 
    ? { 'mismatch': true } 
    : null;
};
@Component({
  selector: 'app-registro',
  imports: [RouterLink, ReactiveFormsModule], 
  template: `
    <div class="register-container">
      <form class="register-form" [formGroup]="form" (ngSubmit)="onSubmit()">
        <h2>Crear Cuenta</h2>

        @if (errorMessage()) {
          <div class="error-banner">
            {{ errorMessage() }}
          </div>
        }

        <div class="form-group">
          <label for="nombre">Nombre Completo</label>
          <input id="nombre" type="text" formControlName="nombre">
                    @if (nombre.invalid && nombre.touched) {             <small class="error-text">El nombre es obligatorio.</small>
          }
        </div>

        <div class="form-group">
          <label for="correo">Correo Electrónico</label>
          <input id="correo" type="email" formControlName="correo">
          @if (correo.invalid && correo.touched) {             <small class="error-text">
              @if (correo.hasError('required')) {                 El correo es obligatorio.
              }
              @if (correo.hasError('email')) {                 Debe ser un correo válido.
              }
            </small>
          }
        </div>

        <div class="form-group">
          <label for="especialidad">Especialidad</label>
          <input id="especialidad" type="text" formControlName="especialidad">
          @if (especialidad.invalid && especialidad.touched) {             <small class="error-text">La especialidad es obligatoria.</small>
          }
        </div>


        <div class="form-group">
          <label for="contraseña">Contraseña</label>           <input id="contraseña" type="password" formControlName="contraseña">           @if (pw.invalid && pw.touched) {             <small class="error-text">
              @if (pw.hasError('required')) {                 La Contraseña es obligatoria.
              }
              @if (pw.hasError('minlength')) {                 Debe tener al menos 6 caracteres.
              }
            </small>
          }
        </div>
        <div class="form-group">
          <label for="confirmarContraseña">Confirmar Contraseña</label>           <input id="confirmarContraseña" type="password" formControlName="confirmarContraseña">           @if (confirmPw.invalid && confirmPw.touched) {             <small class="error-text">Debe confirmar la contraseña.</small>
          }
          @if (form.hasError('mismatch') && confirmPw.touched) {             <small class="error-text">Las contraseñas no coinciden.</small>
          }
        </div>
        <button type="submit" class="btn-submit" [disabled]="form.invalid || isLoading()">
          @if (isLoading()) {
            <span>Registrando...</span>
          } @else {
            <span>Crear Cuenta</span>
          }
        </button>
        <p class="login-link">
          ¿Ya tienes cuenta? <a [routerLink]="['/login']">Inicia Sesión</a>
        </p>
      </form>
    </div>
  `,
  styles: [`
  /* Contenedor principal */
  .register-container {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 20px;
  }

  .register-form {
    max-width: 480px;
    width: 100%;
    background-color: white;
    padding: 2.5rem;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.15);
  }

  .register-form h2 {
    text-align: center;
    color: #333;
    margin-bottom: 0.5rem;
    font-size: 1.8rem;
    font-weight: 600;
  }

  .subtitle {
    text-align: center;
    color: #666;
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    margin-bottom: 1.25rem;
  }

  .form-group label {
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #333;
    font-size: 0.95rem;
  }

  .form-group input {
    padding: 0.85rem;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 0.95rem;
    transition: all 0.3s ease;
    background-color: #f8f9fa;
  }

  .form-group input:focus {
    outline: none;
    border-color: #667eea;
    background-color: white;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  .form-group input::placeholder {
    color: #aaa;
    font-style: italic;
  }

  /* Inputs específicos por tipo */
  .form-group input[type="email"] {
    text-transform: lowercase;
  }

  .form-group input[type="password"] {
    font-family: 'Courier New', monospace;
    letter-spacing: 2px;
  }

  .form-group input[type="password"]::placeholder {
    font-family: Arial, sans-serif;
    letter-spacing: normal;
  }

  .error-text {
    color: #e74c3c;
    font-size: 0.85rem;
    margin-top: 0.4rem;
    display: block;
  }

  .error-banner {
    background-color: #fdeded;
    color: #e74c3c;
    border: 1px solid #e74c3c;
    padding: 0.85rem;
    border-radius: 6px;
    margin-bottom: 1.5rem;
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

  .btn-submit {
    width: 100%;
    padding: 1rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 600;
    margin-top: 0.5rem;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  }

  .btn-submit:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  }

  .btn-submit:active:not(:disabled) {
    transform: translateY(0);
  }

  .btn-submit:disabled {
    background: #aaa;
    cursor: not-allowed;
    opacity: 0.6;
    box-shadow: none;
  }

  .login-link {
    text-align: center;
    margin-top: 1.5rem;
    font-size: 0.9rem;
    color: #666;
  }

  .login-link a {
    color: #667eea;
    font-weight: 600;
    text-decoration: none;
    transition: color 0.3s ease;
  }

  .login-link a:hover {
    color: #764ba2;
    text-decoration: underline;
  }

  /* Responsive */
  @media (max-width: 600px) {
    .register-container {
      padding: 10px;
    }

    .register-form {
      padding: 2rem 1.5rem;
    }

    .register-form h2 {
      font-size: 1.5rem;
    }

    .form-group {
      margin-bottom: 1rem;
    }
  }

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  .btn-submit:disabled span {
    animation: pulse 1.5s ease-in-out infinite;
  }
`],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistroComponent {
  
  #fb = inject(NonNullableFormBuilder); 
  #authService = inject(AuthService);

  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly form = this.#fb.group({
    nombre: ['', [Validators.required]],
    correo: ['', [Validators.required, Validators.email]],
    especialidad: ['', [Validators.required]],
    contraseña: ['', [Validators.required, Validators.minLength(6)]], 
    confirmarContraseña: ['', [Validators.required]] 
  }, { 
    validators: passwordMatchValidator 
  });
  get nombre() { return this.form.controls.nombre; }
  get correo() { return this.form.controls.correo; }
  get especialidad() { return this.form.controls.especialidad; }
  get pw() { return this.form.controls.contraseña; } 
  get confirmPw() { return this.form.controls.confirmarContraseña; } 
  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isLoading.set(true);
    this.errorMessage.set(null);
    const { confirmarContraseña, ...userData } = this.form.getRawValue(); 

    this.#authService.register(userData).subscribe(response => {
      this.isLoading.set(false);

      if (!response) {
        this.errorMessage.set('Error al registrar. Es posible que el correo ya esté en uso.');
      }
    });
  }
}