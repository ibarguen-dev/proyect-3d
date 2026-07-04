import { Component } from '@angular/core';
import { FormGroup, ReactiveFormsModule, UntypedFormBuilder, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ChangePasswordService } from '../../service/change-password/change-password-s';
import { Notification } from 'shared/services/notification/notification';
@Component({
  selector: 'app-recover-password',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './recover-password.html',
  styleUrl: './recover-password.css',
})
export class RecoverPassword {
  year = new Date().getFullYear();
  loginForm!: FormGroup;
  constructor(
    private fb: UntypedFormBuilder,
    private changePasswordService: ChangePasswordService,
    private notification: Notification
  ) { }
  ngOnInit(): void {
    this.formLogininitialize();
  }

  formLogininitialize(): FormGroup {
    return (this.loginForm = this.fb.group({
      email: [null, Validators.required],
    }));
  }

  validForm() {
    if (this.loginForm.valid) {
      this.changePasswordService.changePassword(this.loginForm.value).subscribe({
        next: (response: any) => {
          this.notification.successnotication('exito', response.message);
        },
        error: () => {
          this.notification.errornotication('error', 'Error al recuperar la contraseña');
        }
      });
    }
  }
}
