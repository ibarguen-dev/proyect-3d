import { Component, signal } from '@angular/core';
import { FormGroup, UntypedFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Notification } from 'shared/services/notification/notification';

@Component({
  selector: 'app-user-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './user-modal.html',
  styleUrl: './user-modal.css',
})
export class UserModal {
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
    private notification: Notification
  ) {
    this.initializeForm();
  }

  initializeForm(): FormGroup {
    return (this.formUser = this.fb.group({
      user: ['', [Validators.required, Validators.minLength(4)]],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      roleId: ['', Validators.required],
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
      console.log('Usuario creado:', data);
      setTimeout(() => {
        this.isSpinning.set(false);
        this.notification.successnotication('Usuario creado', 'El usuario se creó correctamente');
        this.hide();
      }, 1000);
    }
  }
}
