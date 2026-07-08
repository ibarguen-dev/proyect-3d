import { Injectable, inject } from '@angular/core';
import { Cookie } from 'shared/services/cookie/cookie';

export type Rol = 'administradores' | 'usuario';

@Injectable({
    providedIn: 'root'
})
export class JwtService {
    private cookie = inject(Cookie);

    /**
     * Decodifica el JWT y retorna los claims decodificados
     */
    decodeToken(): any | null {
        const token = this.cookie.getCookie('token');
        if (!token) {
            return null;
        }

        try {
            const payload = token.split('.')[1];
            const decoded = atob(payload);
            return JSON.parse(decoded);
        } catch {
            return null;
        }
    }

    /**
     * Extrae el rol del JWT decodificado
     */
    getRolFromToken(): Rol | null {
        const decoded = this.decodeToken();
        if (!decoded) {
            return null;
        }

        // Intentar obtener el rol de diferentes posibles campos en el JWT
        return decoded.rol || decoded.role || decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
    }

    /**
     * Obtiene el rol directamente de la cookie (más confiable ya que se guarda durante el login)
     */
    getRol(): Rol | null {
        const rol = this.cookie.getCookie('rol');
        return rol as Rol || null;
    }

    /**
     * Verifica si el usuario tiene uno de los roles especificados
     */
    hasRol(allowedRoles: Rol[]): boolean {
        const userRol = this.getRol();
        if (!userRol) {
            return false;
        }
        return allowedRoles.includes(userRol);
    }
}
