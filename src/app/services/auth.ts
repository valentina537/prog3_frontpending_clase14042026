import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
// ¡ESTA PALABRA ES LA QUE FALTA! -> export
export class AuthService { 
  private apiUrl = 'http://localhost:8080/auth/login';

  constructor(private http: HttpClient) { }

  login(listaDatos: any): Observable<any> {
    return this.http.post(this.apiUrl, listaDatos);
  }
}