import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Cookie } from 'shared/services/cookie/cookie';
import { catchError, throwError } from 'rxjs';
import { Notification } from 'shared/services/notification/notification';
export const requestInterceptor: HttpInterceptorFn = (req, next) => {
  const cookie = inject(Cookie);
  const notification = inject(Notification);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status == 401 || error.status == 403) {
        notification.errornotication('Error', error.error.message);
        //cookie.deleteCookie();
        // setTimeout(() => {
        //   // window.location.href = '/'
        // }, 9000);
      }
      else if (error.status == 404) {
        notification.errornotication('Error', error.error.message);
      }
      else if (error.status == 500 || error.status == 503) {
        notification.errornotication('Error', error.error.message);
      }
      return throwError(() => error);
    })
  )
};
