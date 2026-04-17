import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // 1. Importamos el "hueco" de rutas

@Component({
  selector: 'app-root',
  standalone: true,
  // 2. Quitamos LoginComponent y ponemos RouterOutlet
  imports: [RouterOutlet], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'frontend-angular';
}