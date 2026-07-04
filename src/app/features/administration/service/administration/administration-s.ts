import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'environment';
@Injectable()
export class AdministrationS {
    constructor(private http: HttpClient) { }

    FindUsers(): Observable<any> {
        return this.http.get<any>(`${environment.apiUrl}user/find-all`);
    }
}
