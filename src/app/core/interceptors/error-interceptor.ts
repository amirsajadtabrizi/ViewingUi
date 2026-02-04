import {HttpErrorResponse, HttpInterceptorFn} from '@angular/common/http';
import {BehaviorSubject, catchError, finalize, switchMap, throwError} from 'rxjs';
import {inject} from '@angular/core';
import {Router} from '@angular/router';

import {AuthService} from '@core/services';
import {SnackBarAdapterService} from '@shared/services';
import {ILoginResponse} from '@authentication/models';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  let  isRefreshing = false;
  let refreshTokenSubject = new BehaviorSubject<string | null>(null);
  const authService = inject(AuthService);
  const router = inject(Router);
  const snackBarAdapterService = inject(SnackBarAdapterService);
  const setErrorText = (defaultTextError: string, err: any): string => {
    const errorText = err.error == null ? defaultTextError : err.error.hasOwnProperty('title') ? err.error['title'] : defaultTextError
    return errorText;
  }
  return next(req).pipe(

    catchError((err: HttpErrorResponse) => {

      let errorMessage = '';

      if (err.error instanceof ErrorEvent) {
        // client-side error
        errorMessage = `Error: ${err.error.message}`;
      } else {
        // server-side error
        errorMessage = `Error Status: ${err.status}\nMessage: ${err.message}`;

        switch (err.status) {
          case 400:
            errorMessage = setErrorText('An error has occurred.', err)
            snackBarAdapterService.open(errorMessage, 'error');
            break;
          case 401:
            if (req.url.includes('refreshtoken') || req.url.includes('login')) {
              authService.clearTokens();
              router.navigate(['/login']);
              errorMessage = setErrorText('Authentication Error!', err);
              snackBarAdapterService.open(errorMessage, 'error');
            } else {
              if(!isRefreshing) {
                isRefreshing = true;
                refreshTokenSubject.next(null);

                return authService.refreshAccessToken().pipe(
                  switchMap((newTokens: ILoginResponse) => {
                    refreshTokenSubject.next(newTokens.refresh_token);
                    const cloned = req.clone({
                      setHeaders: { 'Authorization': `Bearer ${newTokens.access_token}` },
                    });
                    return next(cloned);
                  }),
                  finalize(() => {
                    isRefreshing = false;
                  })
                );
              }
              throw err;
            }
            break;
          case 404:
            errorMessage = setErrorText('The requested data was not found.', err);
            snackBarAdapterService.open(errorMessage, 'error');
            break;
          case 500:
            errorMessage = setErrorText('An error has occurred on the server.', err);
            snackBarAdapterService.open(errorMessage, 'error');
            break;
          case 403:
            errorMessage = setErrorText('Access to the requested request is not permitted.', err);
            snackBarAdapterService.open(errorMessage, 'error');
            break;
          case 600:
            errorMessage = setErrorText('An error has occurred on the server. Please contact support.', err);
            snackBarAdapterService.open(errorMessage, 'error');
            break;
          case 429:
            errorMessage = setErrorText('The number of requests has exceeded the limit.', err);
            snackBarAdapterService.open(errorMessage, 'error');
            break;
        }
      }

      // return iif(() => err.status === 401, this.logoutService.logoutByUser(), throwError(errorMessage));
      return throwError(errorMessage);
    }));
};
