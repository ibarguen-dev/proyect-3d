import { Injectable } from '@angular/core';
import { SaleUpdate } from '../model/sales';

@Injectable({
  providedIn: 'root',
})
export class ConvertSalesService {

  updateSale(data: SaleUpdate) {

    return {
      id: data.id,
      clientId: data.clientId,
      date: data.date,
      dateUpdate: data.dateUpdate,
      userId: data.userId,
      state: data.state,
      description: data.description,
      salesTotal: data.salesTotal,
      profit: data.profit,
      cost: data.cost,
      details: data.details
    }
  }

  saveSale(data: SaleUpdate) {
    return {
      clientId: data.clientId,
      date: data.date,
      dateUpdate: data.dateUpdate,
      userId: data.userId,
      state: data.state,
      description: data.description,
      salesTotal: data.salesTotal,
      profit: data.profit,
      cost: data.cost,
      details: data.details
    }
  }
}
