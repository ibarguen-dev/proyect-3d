import { Component, OnInit, signal } from '@angular/core';
import { FormGroup, UntypedFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Notification } from 'shared/services/notification/notification';
import { AdministrationS } from '../../service/administration/administration-s';

@Component({
  selector: 'app-user-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './user-modal.html',
  styleUrl: './user-modal.css',
})
export class UserModal implements OnInit {
  isVisible = signal<boolean>(false);
  isSpinning = signal<boolean>(false);
  formUser!: FormGroup;
  roles = signal<Array<{ id: string; name: string }>>([
    { id: '1', name: 'Administrador' },
    { id: '2', name: 'Vendedor' },
    { id: '3', name: 'Inventario' },
  ]);

  constructor(
    private fb: UntypedFormBuilder,
    private notification: Notification,
    private administrationS: AdministrationS
  ) {

  }
  ngOnInit(): void {
    this.initializeForm();
    this.findRoles();
  }

  findRoles() {
    this.administrationS.FindRoles().subscribe({
      next: (response) => {
        this.roles.set(response);
      },
      complete: () => { },
      error: () => { },
    });
  }

  initializeForm(): FormGroup {
    return (this.formUser = this.fb.group({
      user: ['', [Validators.required, Validators.minLength(4)]],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rolId: ['', Validators.required],
    }));
  }

  show(): void {
    this.isVisible.set(true);
  }

  hide(): void {
    this.isVisible.set(false);
    this.formUser.reset();
  }

  validationForm(): void {
    if (this.formUser.valid) {
      this.isSpinning.set(true);
      const data = this.formUser.value;
      this.createUser(data);
    }
  }

  createUser(data: any) {
    this.administrationS.CreateUser(data).subscribe({
      next: (response) => {
        this.notification.successnotication('Usuario creado', 'El usuario se creó correctamente');
        this.hide();
      },
      complete: () => { },
      error: (error) => {
        this.notification.errornotication('Error', error.error.message);
        this.hide();
      },
    });
  }
}
