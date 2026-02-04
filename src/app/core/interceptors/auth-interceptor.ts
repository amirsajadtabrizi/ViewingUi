import { HttpInterceptorFn } from '@angular/common/http';
import {inject} from '@angular/core';

import {AuthService} from '@core/services';
import {environment} from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const url = req.url.toLowerCase();

  if (!url.startsWith('http') && !url.startsWith('www')) {
    req = req.clone({ url: environment.ApiUrl + url })
  }

  // Inject the current `AuthService` and use it to get an authentication token:
  const authToken = inject(AuthService).getAccessToken();
  // Clone the request to add the authentication header.
  if (authToken) {
    req = req.clone({
      headers: req.headers.append('Authorization', `Bearer ${authToken}`),
    });
  }


  return next(req);
};
