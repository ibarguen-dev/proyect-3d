import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'environment';
import { RecoverPasswordInterface } from '../../interface/recoverPasswordIterface';
@Injectable({
    providedIn: 'root'
})
export class RecoverPasswordS {
    constructor(
        private http: HttpClient,
    ) { }

    recoverPassword(data: RecoverPasswordInterface): Observable<any> {
        return this.http.post(`${environment.apiUrl}auth/forgot-password`, data);
    }
}
