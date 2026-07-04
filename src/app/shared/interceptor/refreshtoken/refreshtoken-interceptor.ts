import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Cookie } from 'shared/services/cookie/cookie';
import { tap } from 'rxjs';
import { Notification } from 'shared/services/notification/notification';
import { Router } from '@angular/router';
import { Refreshtoken } from 'shared/services/refreshtoken/refreshtoken';
import { environment } from 'environment';

export const refreshtokenInterceptor: HttpInterceptorFn = (req, next) => {
  const cookie = inject(Cookie);
  const notification = inject(Notification);
  const router = inject(Router);
  const refreshtoken = inject(Refreshtoken);

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        // Refrescar el token cuando se reciba un código exitoso de 200 a 299
        if (event.status >= 200 && event.status < 300) {
          // Evitar bucles infinitos en peticiones de refresh-token/login, y actuar solo si el usuario está logueado y es a nuestra API
          if (
            req.url.startsWith(environment.apiUrl) &&
            !req.url.includes('auth/refresh-token') &&
            !req.url.includes('user/refresh-token') &&
            !req.url.includes('user/login') &&
            cookie.getCookie('user')
          ) {
            const data = {
              user: cookie.getCookie('user'),
              id: cookie.getCookie('id')
            };

            refreshtoken.refreshToken(data).subscribe({
              next: (res) => {
                cookie.saveCookie('token', res.token);
              },
              error: (err) => {
                notification.errornotication('Error', err.error?.message || 'Error al refrescar el token');
                cookie.deleteCookie();
                setTimeout(() => {
                  router.navigate(['/']);
                }, 1000);
              }
            });
          }
        }
      }
    })
  );
};

