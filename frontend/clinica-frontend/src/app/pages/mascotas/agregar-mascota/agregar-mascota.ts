import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, NonNullableFormBuilder, FormBuilder, Validators } from '@angular/forms';
import { MascotaService } from '../../../core/mascotas/mascota';
import { NuevaMascotaPayload } from '../../../core/mascotas/mascota';
@Component({
  selector: 'app-agregar-mascota',
  imports: [ReactiveFormsModule], 
  template: `
    <h2>Agregar Nueva Mascota</h2>

    <form class="pet-form" [formGroup]="form" (ngSubmit)="onSubmit()">

      @if (errorMessage()) {
        <div class="error-banner">{{ errorMessage() }}</div>
      }
      @if (successMessage()) {
        <div class="success-banner">{{ successMessage() }}</div>
      }

      <fieldset formGroupName="mascota">
        <legend>Datos de la Mascota</legend>

        <div class="form-group">
          <label for="pet-name">Nombre de la Mascota:</label>
          <input type="text" id="pet-name" formControlName="nombre">
          @if (mascota.controls.nombre.invalid && mascota.controls.nombre.touched) {
            <small class="error-text">El nombre es obligatorio.</small>
          }
        </div>

        <div class="form-group">
          <label for="pet-especie">Especie:</label>
          <input type="text" id="pet-especie" formControlName="especie" placeholder="Ej: Perro, Gato">
          @if (mascota.controls.especie.invalid && mascota.controls.especie.touched) {
            <small class="error-text">La especie es obligatoria.</small>
          }
        </div>

        <div class="form-group">
          <label for="pet-raza">Raza:</label>
          <input type="text" id="pet-raza" formControlName="raza" placeholder="Ej: Labrador, Siamés">
          @if (mascota.controls.raza.invalid && mascota.controls.raza.touched) {
            <small class="error-text">La raza es obligatoria.</small>
          }
        </div>

        <div class="form-group">
          <label for="pet-age">Edad (años):</label>
          <input type="number" id="pet-age" formControlName="edad">
          @if (mascota.controls.edad.invalid && mascota.controls.edad.touched) {
            <small class="error-text">La edad es obligatoria y debe ser un número.</small>
          }
        </div>
      </fieldset>

      <fieldset formGroupName="propietario">
        <legend>Datos del Propietario</legend>

        <div class="form-group">
          <label for="owner-name">Nombre del Propietario:</label>
          <input type="text" id="owner-name" formControlName="nombre">
          @if (propietario.controls.nombre.invalid && propietario.controls.nombre.touched) {
            <small class="error-text">El nombre es obligatorio.</small>
          }
        </div>

        <div class="form-group">
          <label for="owner-phone">Teléfono:</label>
          <input type="tel" id="owner-phone" formControlName="telefono" placeholder="Ej: 555-1234">
          @if (propietario.controls.telefono.invalid && propietario.controls.telefono.touched) {
            <small class="error-text">El teléfono es obligatorio.</small>
          }
        </div>

        <div class="form-group">
          <label for="owner-address">Dirección:</label>
          <textarea id="owner-address" formControlName="direccion" rows="3"></textarea>
          @if (propietario.controls.direccion.invalid && propietario.controls.direccion.touched) {
            <small class="error-text">La dirección es obligatoria.</small>
          }
        </div>
      </fieldset>

      <div class="form-group">
        <button type="submit" [disabled]="form.invalid || isLoading()">
          @if (isLoading()) {
            <span>Guardando...</span>
          } @else {
            <span>Agregar Mascota</span>
          }
        </button>
      </div>
    </form>
  `,
  styles: [`
    .page-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    h2 {
      color: #4a90e2;
      margin-bottom: 20px;
      text-align: center;
    }

    .pet-form {
      background-color: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }

    .form-section {
      margin-bottom: 30px;
    }

    .form-section h3 {
      color: #4a90e2;
      margin-bottom: 15px;
      font-size: 1.2rem;
      padding-bottom: 8px;
      border-bottom: 2px solid #e8f4fd;
    }

    fieldset {
      border: none;
      padding: 0;
      margin: 0;
    }

    .form-group {
      margin-bottom: 15px;
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
      color: #333;
    }

    .form-group input,
    .form-group textarea {
      width: 100%;
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 5px;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
      font-size: 14px;
    }

    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: #4a90e2;
      box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.1);
    }

    .form-group textarea {
      resize: vertical;
      min-height: 80px;
    }

    .form-group button {
      width: 100%;
      background-color: #4a90e2;
      color: white;
      padding: 12px 20px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: background-color 0.3s;
      margin-top: 10px;
    }

    .form-group button:hover:not(:disabled) {
      background-color: #357abd;
    }

    .form-group button:disabled {
      background-color: #aaa;
      cursor: not-allowed;
      opacity: 0.6;
    }

    .error-text {
      color: #e74c3c;
      font-size: 0.85rem;
      margin-top: 0.25rem;
      display: block;
    }

    .error-banner,
    .success-banner {
      padding: 12px;
      border-radius: 5px;
      margin-bottom: 20px;
      text-align: center;
      font-weight: 500;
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
      .page-container {
        padding: 10px;
      }

      .pet-form {
        padding: 15px;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgregarMascotaComponent {

  #fb = inject(FormBuilder);
  #router = inject(Router);
  #mascotaService = inject(MascotaService);

  
  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly successMessage = signal<string | null>(null);


  readonly form = this.#fb.group({
    mascota: this.#fb.group({
      nombre: ['', Validators.required],
      especie: ['', Validators.required],
      raza: ['', Validators.required],
      edad: [0, [Validators.required, Validators.min(0)]]
    }),
    propietario: this.#fb.group({
      nombre: ['', Validators.required],
      telefono: ['', Validators.required],
      direccion: ['', Validators.required]
    })
  });
  get mascota() { return this.form.controls.mascota; }
  get propietario() { return this.form.controls.propietario; }


  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.successMessage.set(null);
    const payload = this.form.getRawValue() as NuevaMascotaPayload;

    this.#mascotaService.crear(payload).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.successMessage.set('¡Mascota y propietario agregados exitosamente!');
        this.form.reset();
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err.message || 'Error al guardar. Intente de nuevo.');
      }
    });
  }
}