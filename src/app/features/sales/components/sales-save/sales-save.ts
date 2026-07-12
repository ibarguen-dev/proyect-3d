import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  ReactiveFormsModule,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Cookie } from 'shared/services/cookie/cookie';
import { SalesService } from '../../services/sales.service';
import { inventory } from '../../../inventory/model/inventory';
import { ConvertSalesService } from '../../services/convert-sales.service';
import { Notification } from 'shared/services/notification/notification';
import { InventoryService } from '../../../inventory/services/inventory.service';
import { ClientsService } from '../../../client/service/clients.service';
import { LocalStoreService } from 'shared/services/localstore/localstore.service';

@Component({
  selector: 'app-sales-save',
  imports: [ReactiveFormsModule, DecimalPipe],
  providers: [DatePipe],
  templateUrl: './sales-save.html',
  styleUrl: './sales-save.css',
})
export class SalesSave implements OnInit {
  formSales!: UntypedFormGroup;
  products = signal<inventory[]>([]);
  filteredProducts = signal<inventory[]>([]);
  showProductDropdown = signal(false);
  productSearchTerm = signal('');
  clients = signal<any[]>([]);
  filteredClients = signal<any[]>([]);
  showClientDropdown = signal(false);
  selectedClientName = signal('');
  isButton = signal(false);
  isSpinning = signal(false);
  isViewMode = signal(false);
  update = signal(false);

  constructor(
    private fb: UntypedFormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private notification: Notification,
    private salesService: SalesService,
    private CookieService: Cookie,
    private convertSalesService: ConvertSalesService,
    private datePipe: DatePipe,
    private inventoryService: InventoryService,
    private clientService: ClientsService,
    private localStore: LocalStoreService,
  ) {}

  get detailsFormArray(): FormArray {
    return this.formSales.get('details') as FormArray;
  }

  details = signal<AbstractControl[]>([]);

  ngOnInit(): void {
    this.formSalesInitialize();
    this.loadProducts();
    this.loadClients();
    this.getId();
  }

  formSalesInitialize() {
    const today = this.datePipe.transform(new Date(), 'dd/MM/yyyy') || '';

    this.formSales = this.fb.group({
      id: [''],
      clientId: ['', Validators.required],
      date: [today],
      dateUpdate: [''],
      userId: [this.CookieService.getCookie('userId')], // UserID set as per the requested schema
      state: [true],
      description: [''],
      salesTotal: [0],
      profit: [0],
      cost: [0],
      details: this.fb.array([]),
    });

    this.details.set(this.detailsFormArray.controls);
  }

  loadProducts() {
    const products: any[] = JSON.parse(this.localStore.getLocalStorage('products') || '[]');
    if (products.length > 0) {
      this.products.set(products);
      this.filteredProducts.set(products);

      return;
    }

    this.inventoryService.allProducts().subscribe({
      next: (response: inventory[]) => {
        console.log('respuesta', response);
        this.products.set(response);
        this.filteredProducts.set(response);
      },
    });
  }

  loadClients() {
    const clients: any[] = JSON.parse(this.localStore.getLocalStorage('clients') || '[]');
    if (clients.length > 0) {
      this.clients.set(clients);
      return;
    }

    this.clientService.allClients().subscribe({
      next: (response: any) => {
        console.log('respuesta', response);
        this.clients.set(response);
      },
    });
  }

  getId() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    if (id) {
      this.update.set(true);
      this.isButton.set(true);
      this.getSale(id);
    }
  }

  goToCreateClient() {
    const url = this.route.parent?.snapshot.url.join('/');
    this.router.navigate(['/' + url + '/clients-save'], { relativeTo: this.route });
  }

  validationForm() {
    // Guard sincrónico: evita reentrada si el usuario hace doble-click
    // antes de que Angular aplique el [disabled] ligado a isSpinning()
    if (this.isSpinning()) {
      return;
    }

    if (this.formSales.valid && !this.update() && this.details().length > 0) {
      this.isSpinning.set(true);
      this.saveForm(this.formSales.value);
    } else if (this.formSales.valid && this.update()) {
      this.isSpinning.set(true);
      const data = this.convertSalesService.updateSale(this.formSales.value);
      this.updateForm(data);
    }
  }

  updateForm(data: any) {
    this.salesService.saleUpdate(data, this.formSales.value.id).subscribe({
      next: (res: any) => {
        this.notification.successnotication('Exito', 'Venta actualizada exitosamente');
        console.log('exito', res);
      },
      complete: () => {
        this.isSpinning.set(false);
        this.handleCancel();
        this.localStore.deleteLocalStorage('sales');
        this.localStore.deleteLocalStorage('products');
      },
    });
  }

  addProductById(productId: string) {
    if (!productId) return;

    const product = this.products().find((p) => p.id === productId);
    console.log(product);
    if (!product) return;

    const existingRowIndex = this.detailsFormArray.controls.findIndex(
      (ctrl) => ctrl.get('productId')?.value === productId,
    );

    if (existingRowIndex > -1) {
      const existingCtrl = this.detailsFormArray.at(existingRowIndex);
      const newQuantity = existingCtrl.get('quantity')?.value + 1;
      existingCtrl.patchValue({ quantity: newQuantity });
      this.updateRowTotal(existingRowIndex);
    } else {
      const detailForm = this.fb.group({
        productId: [product.id, Validators.required],
        productName: [product.name],
        quantity: [1, [Validators.required, Validators.min(1)]],
        quantityOld: [0],
        price: [Number(product.price) || 0, [Validators.required, Validators.min(0)]],
        cost: [Number(product.cost) || 0],
        profit: [Number(product.profit) || 0],
        total: [Number(product.price) || 0],
      });

      detailForm.get('quantity')?.valueChanges.subscribe(() => {
        const index = this.detailsFormArray.controls.indexOf(detailForm);
        if (index !== -1) this.updateRowTotal(index);
      });
      detailForm.get('price')?.valueChanges.subscribe(() => {
        const index = this.detailsFormArray.controls.indexOf(detailForm);
        if (index !== -1) this.updateRowTotal(index);
      });

      this.detailsFormArray.push(detailForm);
    }

    this.calculateGrandTotal();
    this.details.set([...this.detailsFormArray.controls]);
  }

  onProductSearch(event: Event) {
    const term = (event.target as HTMLInputElement).value.toLowerCase();
    this.productSearchTerm.set((event.target as HTMLInputElement).value);

    if (!term) {
      this.filteredProducts.set(this.products());
      return;
    }

    this.filteredProducts.set(
      this.products().filter((product) => product.name?.toLowerCase().includes(term)),
    );
  }

  hideProductDropdownDelayed() {
    setTimeout(() => {
      this.showProductDropdown.set(false);
    }, 200);
  }

  selectProduct(product: inventory) {
    this.addProductById(product.id);
    this.productSearchTerm.set('');
    this.filteredProducts.set(this.products());
    this.showProductDropdown.set(false);
  }

  saveForm(data: any) {
    console.log(data);
    this.salesService.saleCreate(data).subscribe({
      next: (res: any) => {
        this.notification.successnotication('Exito', 'Venta creada exitosamente');
        console.log('exito', res);
      },
      complete: () => {
        this.localStore.deleteLocalStorage('sales');
        this.localStore.deleteLocalStorage('products');
        this.isSpinning.set(false);
        this.handleCancel();
      },
    });
  }

  handleCancel(): void {
    const url = this.route.parent?.snapshot.url.join('/');
    this.router.navigate(['/' + url + '/sales'], { relativeTo: this.route });
  }

  getSale(id: string) {
    this.salesService.saleGetById(id).subscribe({
      next: (response: any) => {
        // API puede devolver array o un objeto directo
        const sale = Array.isArray(response) ? response[0] : response;

        if (!sale) return;

        // Patch main form fields
        this.formSales.patchValue({
          id: sale.id,
          clientId: sale.clientId,
          date: sale.date,
          dateUpdate: sale.dateUpdate,
          userId: sale.userId,
          state: sale.state,
          description: sale.description,
          salesTotal: sale.salesTotal,
        });

        // Set selected client name for display
        const client = this.clients().find((c) => c.id === sale.clientId);
        if (client) {
          this.selectedClientName.set(
            `${client.name}${client.email ? ' (' + client.email + ')' : ''}`,
          );
        }

        // Populate details FormArray
        const detailsArray = this.formSales.get('details') as FormArray;
        detailsArray.clear();
        if (sale.details && Array.isArray(sale.details)) {
          for (const detail of sale.details) {
            const product = this.products().find((p) => p.id === detail.productId);
            const productName = product?.name || detail.productName || '';
            const productCost = product ? Number(product.cost) : 0;
            const detailPrice = Number(detail.price) || 0;
            const detailQuantity = detail.quantity || 0;
            const detailProfit = detailQuantity * (detailPrice - productCost);

            const detailForm = this.fb.group({
              productId: [detail.productId, Validators.required],
              productName: [productName],
              quantity: [detailQuantity, [Validators.required, Validators.min(1)]],
              quantityOld: [detail.quantityOld || 0],
              price: [detailPrice, [Validators.required, Validators.min(0)]],
              cost: [productCost],
              profit: [detailProfit],
              total: [Number(detail.total) || 0],
            });

            detailForm.get('quantity')?.valueChanges.subscribe(() => {
              const index = this.detailsFormArray.controls.indexOf(detailForm);
              if (index !== -1) this.updateRowTotal(index);
            });
            detailForm.get('price')?.valueChanges.subscribe(() => {
              const index = this.detailsFormArray.controls.indexOf(detailForm);
              if (index !== -1) this.updateRowTotal(index);
            });

            detailsArray.push(detailForm);
          }
        }
        this.details.set([...this.detailsFormArray.controls]);
        this.calculateGrandTotal();

        // Disable form after populating if view mode
        if (this.isViewMode()) {
          this.formSales.disable();
        }
      },
      error: (err: any) => {
        console.error('Error al cargar la venta', err);
      },
    });
  }

  updateQuantity(event: Event, index: number) {
    const newQuantity = (event.target as HTMLInputElement).value;
    console.log(newQuantity, index);
    this.updateRowTotal(index);
  }

  updateRowTotal(index: number) {
    const row = this.detailsFormArray.at(index);
    const quantity = row.get('quantity')?.value || 0;
    const price = row.get('price')?.value || 0;
    const cost = row.get('cost')?.value || 0;
    const total = quantity * price;
    const profit = quantity * (price - cost);
    row.patchValue({ total, profit }, { emitEvent: false });
    this.calculateGrandTotal();
  }

  calculateGrandTotal() {
    let salesTotal = 0;
    let profitTotal = 0;
    let costTotal = 0;
    for (let control of this.details()) {
      const total = control.get('total')?.value || 0;
      const profit = control.get('profit')?.value || 0;
      const quantity = control.get('quantity')?.value || 0;
      const cost = control.get('cost')?.value || 0;

      salesTotal += total;
      profitTotal += profit;
      costTotal += quantity * cost;
    }
    this.formSales.patchValue(
      { salesTotal, profit: profitTotal, cost: costTotal },
      { emitEvent: false },
    );
  }

  removeDetail(index: number) {
    this.detailsFormArray.removeAt(index);
    this.details.set([...this.detailsFormArray.controls]);
    this.calculateGrandTotal();
  }

  onClientSearch(event: Event) {
    const term = (event.target as HTMLInputElement).value.toLowerCase();
    this.selectedClientName.set(term);

    if (!term) {
      this.filteredClients.set(this.clients());
      console.log(this.filteredClients());
      this.formSales.patchValue({ clientId: '' });
      return;
    }

    this.filteredClients.set(
      this.clients().filter(
        (client) =>
          client.name?.toLowerCase().includes(term) || client.email?.toLowerCase().includes(term),
      ),
    );

    // Clear the clientId value if they are just typing since no client is properly selected yet
    this.formSales.patchValue({ clientId: '' });
  }

  hideDropdownDelayed() {
    setTimeout(() => {
      this.showClientDropdown.set(false);
    }, 200);
  }

  selectClient(client: any) {
    this.formSales.patchValue({ clientId: client.id });
    const name = client.name + (client.email ? ' (' + client.email + ')' : '');
    this.selectedClientName.set(name);
    this.showClientDropdown.set(false);
  }
}
