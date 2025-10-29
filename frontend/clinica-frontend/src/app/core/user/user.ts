import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Usuario } from '../auth/user.model';

export type UpdateUserPayload = Partial<Omit<Usuario, 'id'>>;

export interface UpdateUserResponse {
  message: string;
  usuario: Usuario;
}
@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  #http = inject(HttpClient);
  #apiUrl = `${environment.apiUrl}/usuarios`;

  getUsuarioPorId(id: number): Observable<Usuario> {
    return this.#http.get<Usuario>(`${this.#apiUrl}/${id}`);
  }

  updateUsuario(id: number, payload: UpdateUserPayload): Observable<UpdateUserResponse> { 
    return this.#http.put<UpdateUserResponse>(`${this.#apiUrl}/${id}`, payload); 
  }
}