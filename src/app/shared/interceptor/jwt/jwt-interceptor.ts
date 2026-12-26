import { HttpInterceptorFn } from '@angular/common/http';
import { Cookie } from 'shared/services/cookie/cookie';
import { inject } from '@angular/core';
import { environment } from '../../../../environments/environment';
export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const cookie = inject(Cookie);
  const token = cookie.getCookie('token');

  // Whitelist de dominios confiables
  const trustedDomains = environment.listWhite || [];
  const url = new URL(req.url);

  // Usar url.host (incluye el puerto) en lugar de url.hostname (sin puerto)
  if (token && trustedDomains.some((domain) => url.host.includes(domain))) {
    const clone = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
    console.log("clone", clone)
    return next(clone);
  }
  return next(req);
};
