import { Injectable, inject } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Encryption } from 'shared/services/encryption/encryption';

@Injectable({
    providedIn: 'root'
})
export class Cookie {
    private cookie = inject(CookieService);
    constructor(private encryption: Encryption) { }

    saveCookie(key: string, value: string): void {
        let response;

        switch (key) {
            case 'token':
                response = this.encryption.encrypt(value);
                this.cookie.set(key, response, { expires: 4, sameSite: 'Lax' });
                break;
            case 'user':
                response = this.encryption.encrypt(value);
                this.cookie.set(key, response, { expires: 4, sameSite: 'Lax' });
                break;
            case 'role':
                response = this.encryption.encrypt(value);
                this.cookie.set(key, response, { expires: 4, sameSite: 'Lax' });
                break;
            default:
                this.cookie.set(key, value, { expires: 4, sameSite: 'Lax' });
                break;
        }

    }

    getCookie(key: string): any {
        const cookie = this.cookie.get(key);
        let response;
        switch (key) {
            case 'token':
                response = this.encryption.decrypt(cookie);
                break;
            case 'user':
                response = this.encryption.decrypt(cookie);
                break;
            case 'role':
                response = this.encryption.decrypt(cookie);
                break;
            default:
                response = cookie;
                break;
        }
        return response;
    }

    deleteCookie() {
        this.cookie.deleteAll();
    }
}
