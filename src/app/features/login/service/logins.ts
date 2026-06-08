import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'environment';

@Injectable({
    providedIn: 'root'
})

export class Logins {
    constructor(private AccountHttp: HttpClient) { }

    login(data: any): Observable<any> {
        return this.AccountHttp.post(`${environment.apiUrl}user/login`, data);
    }
}