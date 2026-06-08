import { Injectable, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environment';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class Dashboard {
    private urlBase = environment.apiUrl;

    constructor(private http: HttpClient) { }

    chartsFind(): Observable<any> {
        return this.http.get(`${this.urlBase}/commond`);
    }


}
