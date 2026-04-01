import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token'); // Revisa si hay "carnet"

  if (token) {
    return true; // Hay token, podés pasar
  } else {
    router.navigate(['/login']); // No hay token, te mando al login
    return false;
  }
};