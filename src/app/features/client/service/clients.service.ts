import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { IClient } from 'shared/model/IClient';

export interface ClientFormSave {
  name: string;
  email: string;
  phone: string;
  address: string;
}
@Injectable({
  providedIn: 'root',
})
export class ClientsService {
  private url = environment.apiUrl;

  constructor(private http: HttpClient) { }

  allClients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}client`);
  }


  create(data: ClientFormSave): Observable<IClient> {
    return this.http.post<IClient>(`${this.url}client`, data);
  }

  getClient(id: string): Observable<IClient> {
    return this.http.get<IClient>(`${this.url}client/${id}`);
  }

  updateClient(id: string, data: IClient): Observable<IClient> {
    return this.http.patch<IClient>(`${this.url}client/${id}`, data);
  }

  deleteClient(id: string): Observable<IClient> {
    return this.http.delete<IClient>(`${this.url}client/${id}`);
  }
}
