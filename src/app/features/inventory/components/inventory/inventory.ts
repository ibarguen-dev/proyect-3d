import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CardInventoryComponent } from 'shared/components/card-text-inventario/card-inventory';
import { NotDataComponent } from 'shared/components/notdata/not-data.component';
import { InventoryService } from '../../services/inventory.service';
import { inventory } from '../../model/inventory';
import { ActivatedRoute, Router } from '@angular/router';
import { LocalStoreService } from 'shared/services/localstore/localstore.service';
import { Notification } from 'shared/services/notification/notification';
@Component({
  selector: 'app-inventory',
  imports: [CardInventoryComponent, NotDataComponent],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css',
})
export class Inventory implements OnInit {
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private localStore: LocalStoreService,
    private notification: Notification,
  ) {}
  private http = inject(InventoryService);

  searchTerm = signal<string>('');
  originalData = signal<inventory[]>([]);

  listOfData = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const data = this.originalData();
    if (!term) {
      return data;
    }
    return data.filter((item) => item.name.toLowerCase().includes(term));
  });

  ngOnInit(): void {
    this.localSearch();
  }

  localSearch() {
    const cached = JSON.parse(this.localStore.getLocalStorage('inventory') || '[]');
    console.log(cached);
    if (cached.length > 0) {
      this.originalData.set(cached);
    } else {
      this.loadProducts();
    }
  }

  loadProducts(): void {
    //this.Loading.showLoading();
    this.http.allProducts().subscribe({
      next: (response: inventory[]) => {
        this.originalData.set(response);
        this.localStore.saveLocalStorage('inventory', JSON.stringify(response));
      },
      complete: () => {
        // this.Loading.hideLoading();
      },
    });
  }

  openSaveInventory() {
    this.router.navigate(['../inventory-save'], { relativeTo: this.route });
  }

  editModel(id: string) {
    this.router.navigate(['../inventory-edit', id], { relativeTo: this.route });
  }

  openViewInventory(id: string) {
    this.router.navigate(['../inventory-view', id], { relativeTo: this.route });
  }
}
