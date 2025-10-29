import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from '@angular/core';
// 1. Importar el servicio y la interfaz
import { MascotaService, Mascota } from '../../../core/mascotas/mascota';

@Component({
  selector: 'app-lista-mascotas',
  imports: [], // No necesitamos imports extras, @if y @for son nativos
  
  // ⬇️ Vista (HTML) ⬇️
  template: `
    <h2>Mis Mascotas</h2>

    @if (isLoading()) {
      <div class="loading-state">Cargando mascotas...</div>
    }

    @if (errorMessage()) {
      <div class="error-banner">{{ errorMessage() }}</div>
    }

    @if (mascotas().length > 0) {
      <table class="pet-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Especie</th>
            <th>Raza</th>
            <th>Edad</th>
            <th>Propietario</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          @for (mascota of mascotas(); track mascota.id) {
            <tr>
              <td>{{ mascota.nombre }}</td>
              <td>{{ mascota.especie }}</td>
              <td>{{ mascota.raza }}</td>
              <td>{{ mascota.edad }} años</td>
              <td>{{ mascota.Propietario?.nombre || 'N/A' }}</td>
              <td>
                <button class="btn-delete" (click)="onDelete(mascota.id)">
                  <i class="bi bi-trash-fill"></i> Eliminar
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    } @else if (!isLoading() && !errorMessage()) {
      <div class="empty-state">
        <p>No hay mascotas registradas. ¡Agrega la primera!</p>
      </div>
    }
  `,
  
  // ⬇️ Estilos (CSS) ⬇️
  styles: [
    `
    /* Importamos iconos de Bootstrap (requiere internet) */
    @import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css");

    h2 {
      color: #4a90e2;
      margin-bottom: 1.5rem;
    }

    .pet-table {
      width: 100%;
      border-collapse: collapse;
      background-color: #fff;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      border-radius: 8px;
      overflow: hidden; /* Para que el radius funcione en las esquinas */
    }

    .pet-table th, .pet-table td {
      padding: 12px 15px;
      text-align: left;
      border-bottom: 1px solid #e0e0e0;
      vertical-align: middle;
    }

    .pet-table th {
      background-color: #e8f4fd;
      color: #357abd;
      font-weight: 500;
    }

    .pet-table tr:last-child td {
      border-bottom: none;
    }

    .pet-table tr:hover {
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
    .btn-delete i {
      margin-right: 4px;
    }

    .btn-delete:hover {
      background-color: #c0392b;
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
export class ListaMascotasComponent implements OnInit { 
  
  #mascotaService = inject(MascotaService);

  readonly mascotas = signal<Mascota[]>([]);
  readonly isLoading = signal(true); 
  readonly errorMessage = signal<string | null>(null);
  ngOnInit(): void {
    this.loadMascotas();
  }

  loadMascotas(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null); 

    this.#mascotaService.getMascotas().subscribe({
      next: (data) => {
        this.mascotas.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {

        console.error('Error al cargar mascotas:', err);
        this.errorMessage.set('No se pudieron cargar las mascotas. Intente de nuevo.');
        this.isLoading.set(false);
      }
    });
  }

  onDelete(id: number): void {
    if (!confirm('¿Estás seguro de que quieres eliminar esta mascota? Esta acción no se puede deshacer.')) {
      return;
    }

    this.#mascotaService.deleteMascota(id).subscribe({
      next: () => {
        this.mascotas.update(mascotasActuales => 
          mascotasActuales.filter(mascota => mascota.id !== id)
        );

      },
      error: (err) => {
        console.error('Error al eliminar mascota:', err);
        this.errorMessage.set('Error al eliminar la mascota. Intente de nuevo.');
        setTimeout(() => this.errorMessage.set(null), 3000);
      }
    });
  }
}