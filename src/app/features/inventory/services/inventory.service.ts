import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { IProduct } from 'shared/model/IProduct';
import { inventory } from '../model/inventory';
import { productSave } from '../model/productSave.interface';
import { productUpdate } from '../model/productUpdate.interface';
import { environment } from 'environment';
@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private urlBase = environment.apiUrl;

  constructor(private http: HttpClient) { }

  createProduct(data: productSave): Observable<any> {
    return this.http.post<any>(`${this.urlBase}product`, data);
  }

  allProducts(): Observable<inventory[]> {
    return this.http.get<inventory[]>(`${this.urlBase}product`);
  }

  editProduct(data: productUpdate, id: String): Observable<any> {
    return this.http.patch<inventory>(`${this.urlBase}product/${id}`, data);
  }

  deleteProduct(id: string): Observable<boolean> {
    return this.http.delete<boolean>(`${this.urlBase}product/${id}`);
  }

  getInventory(id: string): Observable<inventory> {
    return this.http.get<inventory>(`${this.urlBase}product/${id}`);
  }
}
