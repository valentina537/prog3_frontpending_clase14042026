import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegistroComponent } from './components/registro/registro'; // Importamos el nuevo componente
import { authGuard } from './guards/auth.guard'; 

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent }, // <--- AGREGÁ ESTA LÍNEA
  { 
    path: 'dashboard', 
    component: LoginComponent, 
    canActivate: [authGuard]
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];