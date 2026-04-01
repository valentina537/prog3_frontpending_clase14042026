import { Routes } from '@angular/router';
//import { LoginComponent } from './components/login/login.component';
import { LoginComponent } from './components/login/login.component';
// Importamos el guardián y el componente de login
import { authGuard } from './guards/auth.guard'; 

export const routes: Routes = [
  { path: 'login', component: LoginComponent }, // Ruta pública [cite: 153]
  { 
    path: 'dashboard', 
    component: LoginComponent, // Por ahora podés usar el mismo o crear uno de Dashboard
    canActivate: [authGuard]    // El Guard revisa si hay token antes de entrar [cite: 147, 159]
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' } // Si entras a la raíz, te manda al login [cite: 164]
];