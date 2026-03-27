import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth'; // Ruta corregida

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  username = '';
  password = '';
  mensajeError = '';

  constructor(private authService: AuthService) {}

  login() {
    const datos = { username: this.username, password: this.password };
    
    this.authService.login(datos).subscribe({
      next: (res: any) => { // Agregamos :any
        console.log('¡Éxito! Token:', res.token);
        alert('Login correcto');
        localStorage.setItem('token', res.token);
      },
      error: (err: any) => { // Agregamos :any
        this.mensajeError = 'Error en las credenciales';
        console.error(err);
      }
    });
  }
}