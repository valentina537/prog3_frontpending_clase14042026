import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // [cite: 3, 74] Es un Singleton
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth'; // La URL de tu backend en IntelliJ

  constructor(private http: HttpClient) { }

  // [cite: 4, 81] El puente (POST) hacia el backend
  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials);
  }

  // [cite: 5, 87] Persistencia en localStorage
  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  // [cite: 94] Función de lectura para el Guard e Interceptor
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // [cite: 6, 103] El botón de "pánico" que limpia todo
  logout(): void {
    localStorage.removeItem('token');
  }
}