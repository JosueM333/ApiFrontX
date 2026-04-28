import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  const requiredRole = route.data?.['role'] as string | undefined;
  const userRole = authService.getUserRole();

  if (requiredRole && userRole !== requiredRole) {
    router.navigate(['/']);
    return false;
  }

  return true;
};
