import { HttpInterceptorFn } from '@angular/common/http';
import { Cookie } from 'shared/services/cookie/cookie';
import { inject } from '@angular/core';
export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const cookie = inject(Cookie);
  const token = cookie.getCookie('token');

  // Whitelist de dominios confiables
  const trustedDomains = ['yessica-back.vercel.app', 'localhost:3002'];
  const url = new URL(req.url);

  if (trustedDomains.some(domain => url.hostname.includes(domain))) {
    const clone = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
    return next(clone);
  }
  return next(req);
};
