export interface Sales {
    id: string;
    userId: string;
    clientId: string;
    date: string;
    dateUpdate: string;
    state: boolean;
    description: string;
    salesTotal: string;
    client: string;
    user: string;
    details: Detail[];
}

export interface Detail {
    id: string;
    saleId: string;
    productId: string;
    quantity: string;
    price: string;
    total: string;
    product: Product;
}

export interface Product {
    id: string;
    name: string;
    price: string;
    cost: string;
    profit: string;
    stock: string;
    description: string;
    state: boolean;
    categoryId: string;
}
