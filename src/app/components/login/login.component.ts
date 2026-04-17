import { Component, OnInit } from '@angular/core'; // Importamos OnInit
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; // Cambiamos FormsModule por Reactive
import { CommonModule } from '@angular/common'; // Para usar *ngIf
import { CustomValidators } from '../../validators/unique-value.validator';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule], // Importamos lo necesario
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private authService: AuthService, 
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    // Configuramos el formulario reactivo
    this.loginForm = this.fb.group({
      username: ['', 
        [Validators.required], 
        [CustomValidators.uniqueValue(this.authService, 'username')] // El validador asíncrono
      ],
      password: ['', [Validators.required]]
    });
  }

  onLogin() {
    if (this.loginForm.valid) {
      // Enviamos los valores del formulario directamente
      this.authService.login(this.loginForm.value).subscribe({
        next: (res: any) => {
          this.authService.saveToken(res.token);
          alert('¡Login exitoso!');
          this.router.navigate(['/dashboard']);
        },
        error: (err: any) => {
          alert('Error: Credenciales inválidas');
        }
      });
    }
  }
}