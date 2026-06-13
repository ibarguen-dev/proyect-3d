import { Injectable, inject } from '@angular/core';
import { Encryption } from '../encryption/encryption';
@Injectable({
    providedIn: 'root',
})
export class LocalStoreService {

    constructor(private encryption: Encryption) { }

    saveLocalStorage(key: string, value: any): void {
        const response = this.encryption.encrypt(value);
        localStorage.setItem(key, response);
    }

    getLocalStorage(key: string): any {
        const local = localStorage.getItem(key);
        const response = this.encryption.decrypt(local!);
        return response;
    }

    deleteLocalStorage(key: string) {
        localStorage.removeItem(key);
    }
}
