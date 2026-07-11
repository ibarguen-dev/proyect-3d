import { Component, OnInit, signal } from '@angular/core';
import {
  ReactiveFormsModule,
  FormsModule,
  Validator,
  FormGroup,
  UntypedFormBuilder,
  Validators,
} from '@angular/forms';
import { Dashboard } from '../../service/dashboard';
import { CardComponent } from 'shared/components/card/card';
@Component({
  selector: 'app-home',
  imports: [
    ReactiveFormsModule,
    FormsModule,
    CardComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  worth = signal<number>(0);
  sale = signal<number>(0);
  product = signal<number>(0);
  profits = signal<number>(0);
  worthSave = signal<number>(0);
  saleSave = signal<number>(0);
  productSave = signal<number>(0);
  profitsSave = signal<number>(0);
  filterForm!: FormGroup;
  // clients!: IProduct;
  // products!: IProduct;
  // sales!: Sales;
  constructor(private http: Dashboard, private fb: UntypedFormBuilder) {

  }

  ngOnInit(): void {
    this.inicializeForm();
    this.loader();
    // this.Hclient();
    // this.Hproduct();
    // this.Hsale();
  }

  loader(): void {
    this.http.chartsFind().subscribe({
      next: (response) => {
        this.loaderGraphics(response);
      },
      complete: () => { },
      error: () => { },
    });
  }

  inicializeForm(): FormGroup {
    return (this.filterForm = this.fb.group({
      startDate: [null, Validators.required],
      endDate: [null, Validators.required],
    }));
  }

  filter(): void {
    if (this.filterForm.valid) {
      this.http.chartsFilter(this.filterForm.value).subscribe({
        next: (response) => {
          this.worth.set(response.totalSalesAmount);
          this.sale.set(response.totalSales);
          this.product.set(response.totalProduct);
          this.profits.set(response.totalProfit);
        },
      });
    }
  }

  clean(): void {
    this.filterForm.patchValue({
      startDate: null,
      endDate: null,
    });
  }

  loaderGraphics(response: any): void {
    this.worth.set(response.totalSalesAmount);
    this.sale.set(response.totalSales);
    this.product.set(response.totalProduct);
    this.profits.set(response.totalProfit);

    this.worthSave.set(response.totalSalesAmount);
    this.saleSave.set(response.totalSales);
    this.productSave.set(response.totalProduct);
    this.profitsSave.set(response.totalProfit);
  }

  loaderGraphicsSave(): void {
    this.worth.set(this.worthSave());
    this.sale.set(this.saleSave());
    this.product.set(this.productSave());
    this.profits.set(this.profitsSave());
  }

  // Hclient(): void {
  //   this.http.clients().subscribe({
  //     next: (response) => {
  //       this.localStore.saveLocalStorage('clients', JSON.stringify(response));
  //       this.clients = response;
  //     },
  //     complete: () => {

  //     },
  //     error: () => { },
  //   });
  // }

  // Hproduct(): void {
  //   this.http.products().subscribe({
  //     next: (response) => {
  //       this.localStore.saveLocalStorage('products', JSON.stringify(response));
  //       this.products = response;
  //     },
  //     complete: () => { },
  //     error: () => { },
  //   });
  // }

  // Hsale(): void {
  //   this.http.sales().subscribe({
  //     next: (response) => {
  //       this.localStore.saveLocalStorage('sales', JSON.stringify(response));
  //       this.sales = response;
  //     },
  //     complete: () => { },
  //     error: () => { },
  //   });
  // }

}
