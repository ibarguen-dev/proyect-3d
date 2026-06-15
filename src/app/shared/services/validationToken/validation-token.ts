import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'environment';
@Injectable({
    providedIn: 'root'
})
export class ValidationToken {
    baseUrl = environment.apiUrl
    constructor(private AccountHttp: HttpClient) { }

    validateToken(data: string): Observable<any> {
        return this.AccountHttp.post(`${this.baseUrl}user/validate-token`, data);
    }
}
