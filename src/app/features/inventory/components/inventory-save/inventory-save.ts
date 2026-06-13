import { Component, OnInit } from '@angular/core';
import {
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  UntypedFormBuilder,
  Validators,
} from '@angular/forms';

import {
  MessagesBodyHttp,
  MessagesErrorHttp,
  MessagesTitle,
} from 'shared/model/Messages';

import { Router, ActivatedRoute } from '@angular/router';
import { productSave } from '../../model/productSave.interface';
import { productUpdate } from '../../model/productUpdate.interface';
import { InventoryService } from '../../services/inventory.service';
@Component({
  selector: 'app-inventory-save',
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './inventory-save.html',
  styleUrl: './inventory-save.css',
})
export class InventorySave implements OnInit {
  FormIventary!: FormGroup;
  price!: number;
  title: string = 'Nuevo Producto';
  update: boolean = false;
  isSpinning: boolean = false;
  isViewMode: boolean = false;
  isButton: boolean = false;
  constructor(
    private fb: UntypedFormBuilder,
    // private http: InventoryService,
    // private Notification: NotificationService,
    private router: Router,
    private route: ActivatedRoute,
    private http: InventoryService,
  ) { }
  ngOnInit(): void {
    this.formInventoryinitialize();
  }

  formInventoryinitialize(): FormGroup {
    return (this.FormIventary = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      stock: ['', Validators.required],
      price: ['', Validators.required],
      cost: ['', Validators.required],
      profit: ['', Validators.required],
      description: [''],
    }));
  }

  handleCancel(): void {
    const url = this.route.parent?.snapshot.url.join('/');
    console.log(url);
    let urlCompleta = '/' + url + '/inventory/';
    this.router.navigate([urlCompleta], { relativeTo: this.route });
  }


  validationForm() {

    if (this.FormIventary.valid && !this.update) {
      this.isSpinning = true;
      const data: productSave = {
        name: this.FormIventary.value.name,
        price: Number(this.FormIventary.value.price),
        stock: Number(this.FormIventary.value.stock),
        cost: Number(this.FormIventary.value.cost),
        profit: Number(this.FormIventary.value.profit),
        description: this.FormIventary.value.description,
        categoryId: this.FormIventary.value.categoryId
      }
      this.saveForm(data);
    }

    if (this.FormIventary.valid && this.update) {


      const data: productUpdate = {
        id: this.FormIventary.value.id,
        name: this.FormIventary.value.name,
        price: Number(this.FormIventary.value.price),
        stock: Number(this.FormIventary.value.stock),
        cost: Number(this.FormIventary.value.cost),
        profit: Number(this.FormIventary.value.profit),
        description: this.FormIventary.value.description,
        categoryId: this.FormIventary.value.categoryId
      }
      console.log(data);
      this.isSpinning = true;
      console.log("edit");
      this.editInventory(data);
    }


  }

  saveForm(data: productSave) {
    this.http.createProduct(data).subscribe({
      next: () => {
        this.isSpinning = false;
        // this.Notification.Successnotication(
        //   MessagesTitle.CREATE,
        //   MessagesBodyHttp.CREATE
        // );
        this.handleCancel();
      },
      complete: () => {

      },
      error: () => {
        this.isSpinning = false;
        // this.Notification.Errornotication(
        //   MessagesTitle.ERROR,
        //   MessagesErrorHttp.ERROR505
        // );
      },
    });
  }
  editFormInventory(data: any) {
    this.FormIventary.setValue({
      id: data.id,
      name: data.name,
      stock: data.stock,
      price: data.price,
      cost: data.cost,
      profit: data.profit,
      description: data.description,
    });
  }
  editInventory(data: productUpdate) {
    const id = data.id;
    console.log(data);
    this.http.editProduct(data, id).subscribe({
      next: () => {
        this.isSpinning = false;
        // this.Notification.Successnotication(
        //   MessagesTitle.CREATE,
        //   MessagesBodyHttp.CREATE
        // );
        this.handleCancel();
      },
      error: () => {
        this.isSpinning = false;
        // this.Notification.Errornotication(
        //   MessagesTitle.ERROR,
        //   MessagesErrorHttp.ERROR505
        // );
      },
    });
  }
  profits() {
    const cost = this.FormIventary.value.cost;
    const price = this.FormIventary.value.price;
    const profit = price - cost;
    this.FormIventary.patchValue({
      profit: profit,
    });
  }
  getInventory(id: string) {
    this.http.getInventory(id).subscribe({
      next: (response) => {
        this.editFormInventory(response);
      },
      error: () => {
        // this.Notification.Errornotication(
        //   MessagesTitle.ERROR,
        //   MessagesErrorHttp.ERROR505
        // );
      },
    });
  }
  getId() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    if (id) {
      this.title = 'Editar Producto';
      this.update = true;

      if (this.router.url.includes('-view')) {
        this.title = 'Detalles del Producto';
        this.isViewMode = true;
        this.FormIventary.disable();
      }

      this.getInventory(id);
    }
  }
  formatterDollar = (value: number): string => `$ ${value}`;
  parserDollar = (value: string): any => value.replace('$ ', '');
}
