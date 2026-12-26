import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { JwtService, Rol } from 'shared/services/jwt/jwt.service';

/**
 * Guard para verificar el rol del usuario.
 *
 * Uso en rutas:
 *
 * // Solo administradores pueden acceder
 * { path: 'admin', canActivate: [rolGuard(['administradores'])], ... }
 *
 * // Solo usuarios pueden acceder
 * { path: 'user-only', canActivate: [rolGuard(['usuario'])], ... }
 *
 * // Administradores O usuarios pueden acceder
 * { path: 'both', canActivate: [rolGuard(['administradores', 'usuario'])], ... }
 */
export const rolGuard = (allowedRoles: Rol[]): CanActivateFn => {
    return (route, state) => {
        const jwtService = inject(JwtService);
        const router = inject(Router);

        const hasAccess = jwtService.hasRol(allowedRoles);

        if (hasAccess) {
            return true;
        }

        // Redirigir a home si no tiene acceso
        router.navigate(['home']);
        return false;
    };
};
