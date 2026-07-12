import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CardVentasComponent } from 'shared/components/card-ventas/card-ventas';
import { NotDataComponent } from 'shared/components/notdata/not-data.component';
import { SalesI } from '../../model/sales';
import { SalesService } from '../../services/sales.service';
import { Notification } from 'shared/services/notification/notification';
import { LocalStoreService } from 'shared/services/localstore/localstore.service';

@Component({
  selector: 'app-sales',
  imports: [RouterModule, CommonModule, CardVentasComponent, NotDataComponent],
  templateUrl: './sales.html',
  styleUrl: './sales.css',
})
export class Sales implements OnInit {
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private http: SalesService,
    private notification: Notification,
    private localStore: LocalStoreService,
  ) {}
  ngOnInit(): void {
    this.loadProducts();
  }

  localSearch() {
    const cached = JSON.parse(this.localStore.getLocalStorage('sales') || '[]');
    console.log(cached);
    if (cached.length > 0) {
      this.listOfData.set(cached);
    } else {
      this.loadProducts();
    }
  }

  loadProducts(): void {
    this.loading.set(true);
    this.http.saleFind().subscribe({
      next: (response) => {
        this.localStore.saveLocalStorage('sales', JSON.stringify(response));
        this.listOfData.set(response);
        this.loading.set(false);
      },
      complete: () => {
        this.loading.set(false);
      },
    });
  }

  listOfData = signal<SalesI[]>([]);
  loading = signal<boolean>(false);
  isButtonModal = signal<boolean>(false);
  editSale = signal<any>(null);

  deleteAllSalesService() {
    this.http.saleDeleteAll().subscribe({
      next: () => {
        this.notification.successnotication('Exito', 'Venta eliminada exitosamente');
        this.listOfData.set([]);
      },
      error: (error) => {
        this.notification.errornotication('Error', 'Error al eliminar la venta');
      },
    });
  }

  openSaveSales() {
    this.router.navigate(['../sales-save'], { relativeTo: this.route });
  }
  // drop(event: CdkDragDrop<string[]>): void {
  //   moveItemInArray(this.listOfData, event.previousIndex, event.currentIndex);
  //   this.cacheSalesService.updateAllCacheSales(this.listOfData);
  // }
  openEditSale(id: string) {
    this.router.navigate(['../sales-edit', id], { relativeTo: this.route });
  }

  openViewSale(id: string) {
    this.router.navigate(['../sales-view', id], { relativeTo: this.route });
  }

  deleteSale(id: string) {
    // this.http.saleDelete(id).subscribe({
    //   next: () => {
    //     this.notification.successnotication('Exito', 'Venta eliminada exitosamente');
    //     this.listOfData.set([])
    //   },
    //   error: (error) => {
    //     this.notification.errornotication('Error', 'Error al eliminar la venta');
    //   }
    // });
  }
}
