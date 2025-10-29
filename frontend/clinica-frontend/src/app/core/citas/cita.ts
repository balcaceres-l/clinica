import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface NuevaCitaPayload {
  idMascota: number;
  idUsuario: number;
  fecha: string; 
  diagnostico?: string;
}
export type UpdateCitaPayload = {
  estado: 'Pendiente' | 'Completada';
}
interface UsuarioInfo {
  id: number;
  nombre: string;
}
interface PropietarioInfo {
  id: number;
  nombre: string;
}
interface MascotaInfo {
  id: number;
  nombre: string;
  Propietario: PropietarioInfo;
}

export interface Cita {
  id: number;
  fecha: string; 
  diagnostico: string | null;
  estado: 'Pendiente' | 'Completada';
  Mascota: MascotaInfo; 
  Usuario: UsuarioInfo; 
}

@Injectable({
  providedIn: 'root'
})
export class CitaService {
  #http = inject(HttpClient);
  #apiUrl = `${environment.apiUrl}/citas`;

  crear(payload: NuevaCitaPayload): Observable<any> {
    return this.#http.post(this.#apiUrl, payload);
  }
  getCitas(): Observable<Cita[]> {
    return this.#http.get<Cita[]>(this.#apiUrl);
  }
  updateCita(id: number, payload: UpdateCitaPayload): Observable<Cita> {
  
    return this.#http.put<Cita>(`${this.#apiUrl}/${id}`, payload);
  }
  deleteCita(id: number): Observable<void> {
    return this.#http.delete<void>(`${this.#apiUrl}/${id}`);
  }
  
}