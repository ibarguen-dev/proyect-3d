import { CanActivateFn, Router } from '@angular/router';
import { Cookie } from 'shared/services/cookie/cookie';
import { inject } from '@angular/core';
import { ValidationToken } from 'shared/services/validationToken/validation-token';

export const tokenGuard: CanActivateFn = (route, state) => {
  const cookie = inject(Cookie);
  const router = inject(Router);
  const validation = inject(ValidationToken);
  const token = cookie.getCookie('token');
  if (token && isValidToken(token)) {
    return true;
  } else {
    return router.navigate(['login']);
  }
};

function isValidToken(token: string) {
  const res = this.validation.validateToken(token);
  if (res) {
    return true;
  } else {
    return false;
  }
}
