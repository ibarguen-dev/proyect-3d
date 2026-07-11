import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'environment';
import { ChangePasswordInterface } from '../../interface/changePasswordInterface';

@Injectable({
    providedIn: 'root'
})
export class ChangePasswordService {
    constructor(
        private http: HttpClient,
    ) { }

    changePassword(data: ChangePasswordInterface): Observable<any> {


        return this.http.put(`${environment.apiUrl}auth/change-password`, data);
    }
}
