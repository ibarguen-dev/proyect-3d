import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CacheSalesService {
  constructor() {}

  saveCacheSales(sales: any): void {
    const cacheKey = 'salesCache';
    const existingCache = sessionStorage.getItem(cacheKey);
    const salesList = existingCache ? JSON.parse(existingCache) : [];

    // Check if the sales already exists in the cache
    const index = salesList.findIndex((item: any) => item.id === sales.id);
    if (index !== -1) {
      // Update existing inventory
      salesList[index] = sales;
    } else {
      // Add new inventory
      salesList.push(sales);
    }

    sessionStorage.setItem(cacheKey, JSON.stringify(salesList));
  }

  updateAllCacheSales(sales: any[]): void {
    const cacheKey = 'salesCache';
    sessionStorage.setItem(cacheKey, JSON.stringify(sales));
  }

  createCacheSales(sales: any): void {
    const cacheKey = 'salesCache';
    const existingCache = sessionStorage.getItem(cacheKey);
    const salesList = existingCache ? JSON.parse(existingCache) : [];
    // Add new inventory to the cache
    salesList.push(sales);
    sessionStorage.setItem(cacheKey, JSON.stringify(salesList));
  }

  getCacheSales(): any[] {
    const cacheKey = 'salesCache';
    const existingCache = sessionStorage.getItem(cacheKey);
    return existingCache ? JSON.parse(existingCache) : [];
  }

  deleteCacheSales(id: string): void {
    const cacheKey = 'salesCache';
    const existingCache = sessionStorage.getItem(cacheKey);
    if (existingCache) {
      const inventoryList = JSON.parse(existingCache);
      const updatedSalesList = inventoryList.filter(
        (item: any) => item.id !== id
      );
      localStorage.setItem(cacheKey, JSON.stringify(updatedSalesList));
    }
  }
}
