import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from '@angular/core';

import { DatePipe } from '@angular/common'; 
import { CitaService, Cita } from '../../../core/citas/cita';
import { AuthService } from '../../../core/auth/auth';
@Component({
  selector: 'app-ver-citas',
  imports: [DatePipe], 
  template: `
    <h2>Mis Citas Agendadas</h2>

    @if (isLoading()) {
      <div class="loading-state">Cargando citas...</div>
    }

    @if (errorMessage()) {
      <div class="error-banner">{{ errorMessage() }}</div>
    }

    @if (citas().length > 0) {
      <table class="citas-table">
        <thead>
          <tr>
            <th>Fecha / Hora</th>
            <th>Mascota</th>
            <th>Propietario</th>
            <th>Veterinario</th>
            <th>Diagnóstico</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          @for (cita of citas(); track cita.id) {
            <tr>
              <td>{{ cita.fecha | date: 'dd/MM/yyyy h:mm a' }}</td>
              <td>{{ cita.Mascota?.nombre || 'N/A' }}</td>
              <td>{{ cita.Mascota?.Propietario?.nombre || 'N/A' }}</td>
              <td>{{ cita.Usuario?.nombre || 'N/A' }}</td>
              <td>{{ cita.diagnostico || 'Sin diagnóstico' }}</td>

              <td>
                <select 
                  class="status-select"
                  [value]="cita.estado"
                  (change)="onStatusChange($event, cita.id)">
                  <option value="Pendiente">Pendiente</option>
                  <option value="Completada">Completada</option>
                </select>
              </td>

              <td>
                <button class="btn-delete" (click)="onDelete(cita.id)">
                  <i class="bi bi-trash-fill"></i>
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    } @else if (!isLoading() && !errorMessage()) {
      <div class="empty-state">
        <p>No hay citas agendadas.</p>
      </div>
    }
  `,
  styles: [
    `
    /* Importamos iconos de Bootstrap (requiere internet) */
    @import url("https://cdn.jsdelivr.npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css");

    h2 {
      color: #4a90e2;
      margin-bottom: 1.5rem;
    }

    .citas-table {
      width: 100%;
      border-collapse: collapse;
      background-color: #fff;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      border-radius: 8px;
      overflow: hidden;
    }

    .citas-table th, .citas-table td {
      padding: 12px 15px;
      text-align: left;
      border-bottom: 1px solid #e0e0e0;
      vertical-align: middle;
    }

    .citas-table th {
      background-color: #e8f4fd;
      color: #357abd;
      font-weight: 500;
    }

    .citas-table td {
      font-size: 0.95rem;
    }

    .citas-table tr:last-child td {
      border-bottom: none;
    }

    .citas-table tr:hover {
      background-color: #f9f9f9;
    }

    .btn-delete {
      background-color: #e74c3c;
      color: white;
      border: none;
      border-radius: 5px;
      padding: 8px 12px;
      cursor: pointer;
      font-size: 0.9rem;
      transition: background-color 0.2s;
      display: flex;
      align-items: center;
    }
    .btn-delete:hover {
      background-color: #c0392b;
    }

    .status-select {
      padding: 8px 10px;
      border: 1px solid #ccc;
      border-radius: 5px;
      background-color: #fff;
      font: inherit;
      cursor: pointer;
    }

    .loading-state, .empty-state {
      text-align: center;
      padding: 2rem;
      font-size: 1.1rem;
      color: #555;
    }

    .error-banner {
      background-color: #fdeded;
      color: #e74c3c;
      border: 1px solid #e74c3c;
      border-radius: 4px;
      padding: 0.75rem;
      margin-bottom: 1rem;
      text-align: center;
    }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VerCitasComponent implements OnInit {


  #citaService = inject(CitaService);
  readonly citas = signal<Cita[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.loadCitas();
  }

  loadCitas(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.#citaService.getCitas().subscribe({
      next: (data) => {
        this.citas.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar citas:', err);
        this.errorMessage.set('No se pudieron cargar las citas. Intente de nuevo.');
        this.isLoading.set(false);
      }
    });
  }

  onDelete(id: number): void {
    if (!confirm('¿Estás seguro de que quieres eliminar esta cita?')) {
      return;
    }

    this.#citaService.deleteCita(id).subscribe({
      next: () => {
        this.citas.update(citasActuales => 
          citasActuales.filter(cita => cita.id !== id)
        );
      },
      error: (err) => {
        console.error('Error al eliminar cita:', err);
        this.errorMessage.set('Error al eliminar la cita. Intente de nuevo.');
        setTimeout(() => this.errorMessage.set(null), 3000);
      }
    });
  }

  onStatusChange(event: Event, id: number): void {
    const selectEl = event.target as HTMLSelectElement;
    const nuevoEstado = selectEl.value as 'Pendiente' | 'Completada';
    const estadoOriginal = this.citas().find(c => c.id === id)?.estado;

    selectEl.disabled = true; 

    this.#citaService.updateCita(id, { estado: nuevoEstado }).subscribe({
      next: () => {
        this.loadCitas();
      },
      error: (err) => {

        console.error('Error al actualizar estado:', err);
        selectEl.value = estadoOriginal || 'Pendiente'; 
        selectEl.disabled = true; 
        this.errorMessage.set('Error al actualizar el estado.');
        setTimeout(() => this.errorMessage.set(null), 3000);
      }
    });
  }
}