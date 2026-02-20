import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';

import {AuthService} from '@core/services';

export const studyAccessGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const role = authService.getUserRole();

  if (role === 'User') {
    router.navigate(['/profile']).then();
    return false;
  }

  return true;
};

