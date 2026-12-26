import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { SalesI } from '../model/sales';
@Injectable({
  providedIn: 'root',
})
export class SalesService {
  private url = environment.apiUrl;
  constructor(private http: HttpClient) { }

  saleCreate(data: any): Observable<any> {
    return this.http.post<any>(`${this.url}sales`, data);
  }

  saleFind(): Observable<any> {
    return this.http.get<any>(`${this.url}sales`);
  }

  saleGetById(id: string): Observable<any> {
    return this.http.get<any>(`${this.url}sales/${id}`);
  }

  saleUpdate(data: any, id: number): Observable<SalesI> {
    return this.http.patch<SalesI>(`${this.url}sales/${id}`, data);
  }

  saleDelete(id: string): Observable<boolean> {
    return this.http.delete<boolean>(`${this.url}sales/${id}`);
  }

  saleDeleteAll(): Observable<boolean> {
    return this.http.delete<boolean>(`${this.url}sales`);
  }
}
