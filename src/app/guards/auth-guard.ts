import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

/**
 * Guard que protege rutas privadas.
 * Si el usuario no está autenticado, lo redirige a /login
 * y guarda la URL original como queryParam 'returnUrl' para
 * redirigirlo de vuelta tras iniciar sesión correctamente.
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  // Redirige al login guardando la ruta que intentó visitar
  router.navigate(['/login'], {
    queryParams: { returnUrl: state.url },
  });
  return false;
};
