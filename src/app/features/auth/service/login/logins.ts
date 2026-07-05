import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'environment';
import { LoginInterface, LoginResponseInterface } from '../../interface/loginInterface';

@Injectable({
    providedIn: 'root'
})

export class Logins {
    constructor(private AccountHttp: HttpClient) { }

    login(data: LoginInterface): Observable<LoginResponseInterface> {
        return this.AccountHttp.post<LoginResponseInterface>(`${environment.apiUrl}auth/login`, data);
    }
}