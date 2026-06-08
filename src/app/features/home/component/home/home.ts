import { Component, OnInit } from '@angular/core';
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
  worth!: number;
  sale!: number;
  product!: number;
  profits!: number;
  worthSave!: number;
  saleSave!: number;
  productSave!: number;
  profitsSave!: number;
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
    // this.http.chartsFind().subscribe({
    //   next: (response) => {
    //     this.loaderGraphics(response);
    //   },
    //   complete: () => {},
    //   error: () => {},
    // });
  }

  inicializeForm(): FormGroup {
    return (this.filterForm = this.fb.group({
      startDate: [null, Validators.required],
      endDate: [null, Validators.required],
    }));
  }

  filter(): void {
    if (this.filterForm.valid) {
      // this.http.chartsFind(this.filterForm.value).subscribe({
      //   next: (response) => {
      //     this.worth = response.worth;
      //     this.sale = response.sale;
      //     this.product = response.product;
      //     this.profits = response.profits;
      //   },
      //   complete: () => { },
      //   error: () => { },
      // });
    }
  }

  clean(): void {
    this.filterForm.patchValue({
      startDate: null,
      endDate: null,
    });
  }

  loaderGraphics(response: any): void {
    this.worth = response.worth;
    this.sale = response.sale;
    this.product = response.product;
    this.profits = response.profits;

    this.worthSave = response.worth;
    this.saleSave = response.sale;
    this.productSave = response.product;
    this.profitsSave = response.profits;
  }

  loaderGraphicsSave(): void {
    this.worth = this.worthSave;
    this.sale = this.saleSave;
    this.product = this.productSave;
    this.profits = this.profitsSave;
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
