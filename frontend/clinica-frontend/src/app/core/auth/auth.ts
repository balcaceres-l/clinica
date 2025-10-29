// src/app/core/auth/auth.service.ts
import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment'; // 1. Importa el entorno
import { tap, catchError, Observable, of } from 'rxjs';
import { Usuario } from './user.model';

interface LoginResponse {
  message: string;
  usuario: Usuario;
}
interface RegisterResponse {
  message: string;
  usuario: Usuario;
}


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  #http = inject(HttpClient);
  #router = inject(Router);
  #apiUrl = environment.apiUrl; 
  #currentUser = signal<Usuario | null>(null);

  readonly currentUser = this.#currentUser.asReadonly();
  readonly isAuthenticated = computed(() => !!this.#currentUser());

  constructor() {
    const storedUser = sessionStorage.getItem('clinica_user');
    if (storedUser) {
      this.#currentUser.set(JSON.parse(storedUser));
    }
  }
  updateCurrentUser(updatedUser: Usuario): void {
    const userToStore: Usuario = {
      id: updatedUser.id,
      nombre: updatedUser.nombre,
      correo: updatedUser.correo,
      especialidad: updatedUser.especialidad
    };
    
    this.#currentUser.set(userToStore);
    sessionStorage.setItem('clinica_user', JSON.stringify(userToStore));
  }


  login(credentials: unknown): Observable<LoginResponse | null> {
    return this.#http.post<LoginResponse>(`${this.#apiUrl}/usuarios/login`, credentials)
      .pipe(
        tap(response => {
          this.#currentUser.set(response.usuario);
          sessionStorage.setItem('clinica_user', JSON.stringify(response.usuario));
          this.#router.navigateByUrl('/');
        }),
        catchError(() => {
          return of(null);
        })
      );
  }
  register(userData: unknown): Observable<RegisterResponse | null> {
    
    return this.#http.post<RegisterResponse>(`${this.#apiUrl}/usuarios`, userData)
      .pipe(
        tap(response => {
          console.log(response.message); 
          this.#router.navigateByUrl('/login');
        }),
        catchError((error) => {
          console.error('Error en el registro:', error);
          return of(null);
        })
      );
  }
  logout(): void {
    this.#currentUser.set(null);
    sessionStorage.removeItem('clinica_user');
    this.#router.navigateByUrl('/login');
  }
}
