import { Component, signal } from '@angular/core';
import { FormGroup, UntypedFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Notification } from 'shared/services/notification/notification';

@Component({
  selector: 'app-role-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './role-modal.html',
  styleUrl: './role-modal.css',
})
export class RoleModal {
  isVisible = signal<boolean>(false);
  isSpinning = signal<boolean>(false);
  formRole!: FormGroup;

  constructor(
    private fb: UntypedFormBuilder,
    private notification: Notification
  ) {
    this.initializeForm();
  }

  initializeForm(): FormGroup {
    return (this.formRole = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
    }));
  }

  show(): void {
    this.isVisible.set(true);
  }

  hide(): void {
    this.isVisible.set(false);
    this.formRole.reset();
  }

  validationForm(): void {
    if (this.formRole.valid) {
      this.isSpinning.set(true);
      const data = this.formRole.value;
      console.log('Rol creado:', data);
      setTimeout(() => {
        this.isSpinning.set(false);
        this.notification.successnotication('Rol creado', 'El rol se creó correctamente');
        this.hide();
      }, 1000);
    }
  }
}
