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
    private route: ActivatedRoute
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
  handleCancel(): void { }

  profits() {
    const cost = this.FormIventary.value.cost;
    const price = this.FormIventary.value.price;
    const profit = price - cost;
    this.FormIventary.patchValue({
      profit: profit,
    });
  }

  validationForm() { }
}
