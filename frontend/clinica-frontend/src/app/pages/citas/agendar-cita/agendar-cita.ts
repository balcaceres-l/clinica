import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, NonNullableFormBuilder,FormBuilder, Validators } from '@angular/forms';
import { CitaService, NuevaCitaPayload } from '../../../core/citas/cita';
import { MascotaService, Mascota } from '../../../core/mascotas/mascota';
import { AuthService } from '../../../core/auth/auth';

@Component({
  selector: 'app-agendar-cita',
  imports: [ReactiveFormsModule],
  
  template: `
    <h2>Agendar Nueva Cita</h2>

    <form class="appointment-form" [formGroup]="form" (ngSubmit)="onSubmit()">

      @if (errorMessage()) {
        <div class="error-banner">{{ errorMessage() }}</div>
      }
      @if (successMessage()) {
        <div class="success-banner">{{ successMessage() }}</div>
      }

      <div class="form-group">
        <label for="idMascota">Mascota:</label>
        <select id="idMascota" formControlName="idMascota">
          <option value="" disabled>-- Seleccione una mascota --</option>

          @for (mascota of mascotas(); track mascota.id) {
            <option [value]="mascota.id">
              {{ mascota.nombre }} (Dueño: {{ mascota.Propietario?.nombre || 'N/A' }})
            </option>
          }
        </select>
        @if (form.controls.idMascota.invalid && form.controls.idMascota.touched) {
          <small class="error-text">Debe seleccionar una mascota.</small>
        }
      </div>

      <div class="form-group">
        <label for="fecha">Fecha y Hora:</label>
        <input type="datetime-local" id="fecha" formControlName="fecha">
        @if (form.controls.fecha.invalid && form.controls.fecha.touched) {
          <small class="error-text">Debe seleccionar una fecha y hora.</small>
        }
      </div>

      <div class="form-group">
        <label for="diagnostico">Diagnóstico (Opcional):</label>
        <textarea id="diagnostico" formControlName="diagnostico" rows="4" 
                  placeholder="Motivo de la visita o diagnóstico inicial..."></textarea>
      </div>

      <div class="form-group">
        <button type="submit" [disabled]="form.invalid || isLoading()">
          @if (isLoading()) {
            <span>Agendando...</span>
          } @else {
            <span>Agendar Cita</span>
          }
        </button>
      </div>
    </form>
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
      margin-bottom: 20px;
      text-align: center;
      font-size: 1.8rem;
    }

    .appointment-form {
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

    /* Estilos para inputs, textarea y select */
    .form-group input,
    .form-group textarea,
    .form-group select {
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

    /* Estilos específicos para el select */
    .form-group select {
      cursor: pointer;
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%234a90e2' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 12px center;
      padding-right: 35px;
    }

    .form-group select::-ms-expand {
      display: none; /* Oculta la flecha por defecto en IE */
    }

    /* Estilos específicos para el input datetime-local */
    .form-group input[type="datetime-local"] {
      cursor: pointer;
    }

    .form-group input[type="datetime-local"]::-webkit-calendar-picker-indicator {
      cursor: pointer;
      filter: invert(47%) sepia(58%) saturate(1352%) hue-rotate(186deg) brightness(92%) contrast(87%);
    }

    /* Estados focus */
    .form-group input:focus,
    .form-group textarea:focus,
    .form-group select:focus {
      outline: none;
      border-color: #4a90e2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
    }

    /* Textarea específico */
    .form-group textarea {
      resize: vertical;
      min-height: 100px;
      line-height: 1.5;
    }

    /* Placeholder */
    .form-group input::placeholder,
    .form-group textarea::placeholder {
      color: #999;
      font-style: italic;
    }

    /* Botón de submit */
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

    /* Mensajes de error */
    .error-text {
      color: #e74c3c;
      font-size: 0.85rem;
      margin-top: 5px;
      display: block;
    }

    /* Banners de error y éxito */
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

    /* Responsive */
    @media (max-width: 600px) {
      :host {
        padding: 10px;
      }

      .appointment-form {
        padding: 20px 15px;
      }

      h2 {
        font-size: 1.5rem;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendarCitaComponent implements OnInit { 
  

  #fb = inject(NonNullableFormBuilder);
  #router = inject(Router);
  #citaService = inject(CitaService);
  #mascotaService = inject(MascotaService);
  #authService = inject(AuthService);

  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly successMessage = signal<string | null>(null);

  readonly mascotas = signal<Mascota[]>([]);

  #idUsuarioLogueado: number | null = null;
  readonly form = this.#fb.group({
    idMascota: ['', [Validators.required]],
    fecha: ['', [Validators.required]],
    diagnostico: [''] 
  });

  constructor() {
    const currentUser = this.#authService.currentUser();
    if (currentUser) {
      this.#idUsuarioLogueado = currentUser.id;
    }
  }

  ngOnInit(): void {
    this.#mascotaService.getMascotas().subscribe({
      next: (data) => {
        this.mascotas.set(data);
      },
      error: (err) => {
        console.error('Error al cargar mascotas:', err);
        this.errorMessage.set('Error al cargar la lista de mascotas.');
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (!this.#idUsuarioLogueado) {
       this.errorMessage.set('Error de autenticación. No se pudo identificar al veterinario.');
       return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.successMessage.set(null);
    const payload: NuevaCitaPayload = {
      ...this.form.getRawValue(),
      idUsuario: this.#idUsuarioLogueado,
      idMascota: +this.form.getRawValue().idMascota!
    };

    this.#citaService.crear(payload).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.successMessage.set('¡Cita agendada exitosamente!');
        this.form.reset();
        this.form.markAsPristine();
        this.form.markAsUntouched();
      },
      error: (err) => {
        this.isLoading.set(false);
        const message = err?.error?.message || 'Error al agendar la cita. Intente de nuevo.';
        this.errorMessage.set(message);
      }
    });
  }
}