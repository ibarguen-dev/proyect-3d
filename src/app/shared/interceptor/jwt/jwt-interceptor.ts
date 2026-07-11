import { HttpInterceptorFn } from '@angular/common/http';
import { Cookie } from 'shared/services/cookie/cookie';
import { inject } from '@angular/core';
export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const cookie = inject(Cookie);
  const token = cookie.getCookie('token');

  // Whitelist de dominios confiables
  const trustedDomains = ['yessica-back.vercel.app', 'localhost:3002'];
  const url = new URL(req.url);

  // Usar url.host (incluye el puerto) en lugar de url.hostname (sin puerto)
  if (token && trustedDomains.some(domain => url.host.includes(domain))) {
    const clone = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
    return next(clone);
  }
  return next(req);
};
