import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {AuthService} from '@core/services';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const token = authService.getRefreshToken();
  if (token != null && token != 'null' && token != '') {
    return true;
  }
  router.navigate(['/login']).then();
  return false;
};
