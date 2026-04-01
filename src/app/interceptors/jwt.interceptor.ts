import { HttpInterceptorFn } from '@angular/common/http';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  // 1. Buscamos el token en el almacenamiento del navegador
  const token = localStorage.getItem('token');
  
  // 2. Si el token existe, "clonamos" la petición y le pegamos el token
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    // Enviamos la petición con el token
    return next(cloned);
  }
  
  // 3. Si no hay token, la petición sigue su curso normal
  return next(req);
};