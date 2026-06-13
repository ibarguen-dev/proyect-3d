import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Cookie } from 'shared/services/cookie/cookie';
import { catchError, throwError } from 'rxjs';
export const requestInterceptor: HttpInterceptorFn = (req, next) => {
  const cookie = inject(Cookie);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status == 401 || error.status == 403) {
        cookie.deleteCookie();
        window.location.href = '/login'
      }
      return throwError(() => error);
    })
  )
};
