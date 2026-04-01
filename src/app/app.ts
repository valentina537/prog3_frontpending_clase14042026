import { Component } from '@angular/core';
import { LoginComponent } from './components/login/login.component'; // <--- Fíjate que la ruta sea correcta

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LoginComponent], // <--- Agregamos LoginComponent aquí
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'frontend-angular';
}