import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  credentials = { username: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.authService.login(this.credentials).subscribe({
      next: (res: any) => {
        this.authService.saveToken(res.token); // Guardamos el token
        alert('¡Login exitoso!');
        this.router.navigate(['/dashboard']); // Nos movemos al dashboard
      },
      error: (err: any) => {
        alert('Error: Credenciales inválidas');
      }
    });
  }
}