import { Component, OnInit, signal } from '@angular/core';
import {
  FormGroup,
  UntypedFormBuilder,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientFormSave, ClientFormUpdate } from '../../model/ClientForm';
import { ClientsService } from '../../service/clients.service';
import { Notification } from 'shared/services/notification/notification';
import { LocalStoreService } from 'shared/services/localstore/localstore.service';
@Component({
  selector: 'app-client-save',
  imports: [ReactiveFormsModule],
  templateUrl: './client-save.html',
  styleUrl: './client-save.css',
})
export class ClientSave implements OnInit {
  formClients!: FormGroup;
  isSpinning = signal<boolean>(false);
  isViewMode = signal<boolean>(false);
  update = signal<boolean>(false);
  title = signal<string>('Nuevo Cliente');
  isButton = signal<boolean>(false);

  constructor(
    private fb: UntypedFormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private notification: Notification,
    private clientService: ClientsService,
    private localStore: LocalStoreService,
  ) {
    this.initializeForm();
  }
  ngOnInit(): void {
    this.getId();
  }

  handleCancel(): void {
    const url = this.route.parent?.snapshot.url.join('/');
    console.log(url);
    this.router.navigate(['/' + url + '/clients'], { relativeTo: this.route });
  }

  initializeForm(): FormGroup {
    return (this.formClients = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      phone: ['', [Validators.maxLength(10), Validators.minLength(10)]],
      address: [''],
      email: [''],
    }));
  }

  validationForm() {
    // Guard sincrónico: evita reentrada si el usuario hace doble-click
    // antes de que Angular aplique el [disabled] ligado a isSpinning()
    if (this.isSpinning()) {
      return;
    }

    if (this.formClients.valid && !this.update()) {
      this.isSpinning.set(true);
      const data: ClientFormSave = this.mapToClientFormSave();
      this.saveForm(data);
    } else if (this.formClients.valid && this.update()) {
      this.isSpinning.set(true);
      const data: ClientFormUpdate = this.mapToClientFormUpdate();
      this.updateForm(data);
    }
  }
  private mapToClientFormSave(): ClientFormSave {
    const formValue = this.formClients.value;
    return {
      name: formValue.name,
      phone: formValue.phone,
      address: formValue.address,
      email: formValue.email,
    };
  }

  private mapToClientFormUpdate(): ClientFormUpdate {
    const formValue = this.formClients.value;
    return {
      id: formValue.id,
      name: formValue.name,
      phone: formValue.phone,
      address: formValue.address,
      email: formValue.email,
    };
  }

  getId() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    if (id) {
      this.title.set('Editar Cliente');
      this.update.set(true);
      this.isButton.set(true);

      if (this.router.url.includes('-view')) {
        this.title.set('Detalles del Cliente');
        this.isViewMode.set(true);
        this.formClients.disable();
      }

      this.getClient(id);
    }
  }

  getClient(id: string) {
    this.clientService.getClient(id).subscribe({
      next: (response) => {
        this.formClients.patchValue(response);
      },
      complete: () => {},
      error: (error) => {
        console.log(error);
      },
    });
  }

  saveForm(data: ClientFormSave) {
    this.clientService.create(data).subscribe({
      next: (response) => {
        this.isSpinning.set(false);
        this.handleCancel();
      },
      complete: () => {
        this.localStore.deleteLocalStorage('clients');
        this.notification.successnotication('Cliente creado', 'Cliente creado correctamente');
      },
    });
  }

  updateForm(data: ClientFormUpdate) {
    this.clientService.updateClient(data.id, data).subscribe({
      next: () => {
        this.isSpinning.set(false);
        this.handleCancel();
      },
      complete: () => {
        this.localStore.deleteLocalStorage('clients');
        this.notification.successnotication(
          'Cliente actualizado',
          'Cliente actualizado correctamente',
        );
      },
    });
  }
}
