import { inject, Injectable } from '@angular/core';
import { LocalStoreService } from 'shared/services/localstore/localstore.service';

@Injectable({
  providedIn: 'root',
})
export class CacheInventoryService {
  private localStoreService = inject(LocalStoreService);
  constructor() { }

  saveCacheInventory(inventory: any): void {
    const cacheKey = 'inventoryCache';
    const existingCache = this.localStoreService.getLocalStorage(cacheKey);
    const inventoryList = existingCache ? JSON.parse(existingCache) : [];

    // Check if the inventory already exists in the cache
    const index = inventoryList.findIndex(
      (item: any) => item.id === inventory.id
    );
    if (index !== -1) {
      // Update existing inventory
      inventoryList[index] = inventory;
    } else {
      // Add new inventory
      inventoryList.push(inventory);
    }

    this.localStoreService.saveLocalStorage(cacheKey, JSON.stringify(inventoryList));
  }

  updateAllCacheInventory(inventory: any[]): void {
    const cacheKey = 'inventoryCache';
    this.localStoreService.saveLocalStorage(cacheKey, JSON.stringify(inventory));
  }

  createCacheInventory(inventory: any): void {
    const cacheKey = 'inventoryCache';
    const existingCache = localStorage.getItem(cacheKey);
    const inventoryList = existingCache ? JSON.parse(existingCache) : [];

    // Add new inventory to the cache
    inventoryList.push(inventory);
    localStorage.setItem(cacheKey, JSON.stringify(inventoryList));
  }

  getCacheInventory(): any[] {
    const cacheKey = 'inventoryCache';
    const existingCache = sessionStorage.getItem(cacheKey);
    return existingCache ? JSON.parse(existingCache) : [];
  }

  deleteCacheInventory(id: string): void {
    const cacheKey = 'inventoryCache';
    const existingCache = sessionStorage.getItem(cacheKey);
    if (existingCache) {
      const inventoryList = JSON.parse(existingCache);
      const updatedInventoryList = inventoryList.filter(
        (item: any) => item.id !== id
      );
      sessionStorage.setItem(cacheKey, JSON.stringify(updatedInventoryList));
    }
  }
}
