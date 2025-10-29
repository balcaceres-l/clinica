import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface NuevaMascotaPayload {
  mascota: {
    nombre: string;
    especie: string;
    raza: string;
    edad: number;
  };
  propietario: {
    nombre: string;
    telefono: string;
    direccion: string;
  };
}
export interface PropietarioInfo {
  nombre: string;
  direccion: string;
}
export interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  edad: number;
  idPropietario: number;
  Propietario?: PropietarioInfo; 
}

@Injectable({
  providedIn: 'root'
})
export class MascotaService {
  #http = inject(HttpClient);
  #apiUrl = `${environment.apiUrl}/mascotas`;

  
  crear(payload: NuevaMascotaPayload): Observable<any> {
    return this.#http.post(this.#apiUrl, payload);
  }

  getMascotas(): Observable<Mascota[]> {
    return this.#http.get<Mascota[]>(this.#apiUrl);
  }
  deleteMascota(id: number): Observable<void> {
    return this.#http.delete<void>(`${this.#apiUrl}/${id}`);
  }

}