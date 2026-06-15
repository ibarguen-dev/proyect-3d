import { Injectable, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'environment';
@Injectable({
    providedIn: 'root'
})
export class Refreshtoken {
    baseUrl = environment.apiUrl
    constructor(private AccountHttp: HttpClient) { }

    refreshToken(data: any): Observable<any> {
        return this.AccountHttp.post(`${this.baseUrl}auth/refresh-token`, data);
    }
}
