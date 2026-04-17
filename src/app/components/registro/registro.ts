import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { CustomValidators } from '../../validators/unique-value.validator';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class RegistroComponent implements OnInit {
  registroForm!: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.registroForm = this.fb.group({
      // Campo Username con validación asíncrona
      username: [
        '', 
        [Validators.required, Validators.minLength(4)], 
        [CustomValidators.uniqueValue(this.authService, 'username')] // El validador genérico
      ],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // Este "getter" ayuda a que el HTML sea más limpio
  get username() {
    return this.registroForm.get('username');
  }

onRegister() {
  if (this.registroForm.valid) {
    this.authService.register(this.registroForm.value).subscribe({
      next: () => {
        alert('¡Usuario creado con éxito!');
        this.router.navigate(['/login']);
      },
      error: (err: any) => { // Agregamos : any acá
        console.error(err);
        alert('Error al registrar: ' + (err.error || 'Error del servidor'));
      }
    });
  }
}
}