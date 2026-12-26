export interface SalesI {
  id: string;
  product: string;
  amount: string;
  price: string;
  salesTotal: string;
  date: string;
  profits: string;
  worth: string;
  idProduct: string;
  nameProduct: string;
  description: string;
  client: string;
}

export interface SaleList {
  response: SalesI[];
}

export interface SaleDetail {
  productId: string;
  quantity: number;
  quantityOld: number;
  price: number;
  total: number;
  productName?: string; // Optional helper for UI
}

export interface SaleRequest {
  clientId?: string;
  date: string;
  dateUpdate: string;
  userId: string;
  state: boolean;
  description: string;
  salesTotal: number;
  profit: number;
  cost: number;
  details: SaleDetail[];
}

export interface SaleUpdate {
  id?: string;
  clientId?: string;
  date: string;
  dateUpdate: string;
  userId: string;
  state: boolean;
  description: string;
  salesTotal: number;
  profit: number;
  cost: number;
  details: SaleDetail[];
}
