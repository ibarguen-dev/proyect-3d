import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';
import { environment } from 'environment';

@Injectable({
  providedIn: 'root',
})
export class Encryption {
  secretKey: string = environment.key;

  encrypt(value: string) {
    return CryptoJS.AES.encrypt(value, this.secretKey).toString();
  }

  decrypt(textToDecrypt: string): string {
    if (!textToDecrypt) {
      return '';
    }
    return CryptoJS.AES.decrypt(textToDecrypt, this.secretKey).toString(CryptoJS.enc.Utf8);
  }
}
