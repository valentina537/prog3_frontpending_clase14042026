import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth';

  constructor(private http: HttpClient) { }

  // [cite: 4, 81] El puente (POST) hacia el backend para entrar
  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials);
  }

  // NUEVO: Método para registrar usuarios en la DB
  register(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, userData);
  }

  //  Validador asíncrono genérico (Pide el PDF)
  checkUnique(field: string, value: string): Observable<boolean> {
    // Apuntamos al endpoint que configuramos en el ValidationController
    return this.http.get<boolean>(`http://localhost:8080/api/validators/check-unique?field=${field}&value=${value}`);
  }

  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
  }
}