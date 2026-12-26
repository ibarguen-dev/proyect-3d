import { Injectable } from '@angular/core';
import { LocalStoreService } from 'shared/services/localstore/localstore.service';

@Injectable({
  providedIn: 'root',
})
export class CacheClientService {
  constructor(private localStore: LocalStoreService) { }

  saveCacheClient(client: any): void {
    const cacheKey = 'clientCache';
    const existingCache = this.localStore.getLocalStorage(cacheKey);
    const clientList = existingCache ? JSON.parse(existingCache) : [];

    // Check if the sales already exists in the cache
    const index = clientList.findIndex((item: any) => item.id === client.id);
    if (index !== -1) {
      // Update existing inventory
      clientList[index] = client;
    } else {
      // Add new inventory
      clientList.push(client);
    }

    this.localStore.saveLocalStorage(cacheKey, JSON.stringify(clientList));
  }

  updateAllCacheClient(client: any[]): void {
    const cacheKey = 'clientCache';
    this.localStore.saveLocalStorage(cacheKey, JSON.stringify(client))
  }
}
