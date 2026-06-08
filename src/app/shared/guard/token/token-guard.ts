import { CanActivateFn, Router } from '@angular/router';
import { Cookie } from 'shared/services/cookie/cookie';
import { inject } from '@angular/core';

export const tokenGuard: CanActivateFn = (route, state) => {
  const cookie = inject(Cookie);
  const router = inject(Router);
  const token = cookie.getCookie('token');
  if (token && isValidToken(token)) {
    return true;
  } else {
    return router.navigate(['login']);
  }
};

function isValidToken(token: string) {
  const payload = JSON.parse(atob(token.split('.')[1]));
  return payload.exp > Date.now() / 1000;
}
