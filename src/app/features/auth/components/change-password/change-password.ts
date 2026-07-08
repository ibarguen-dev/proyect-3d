import { Component } from '@angular/core';
import { ReactiveFormsModule, UntypedFormBuilder, FormGroup, Validators } from '@angular/forms';
import { Notification } from 'shared/services/notification/notification';
import { ChangePasswordService } from '../../service/change-password/change-password-s';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './change-password.html',
  styleUrl: './change-password.css',
})
export class ChangePassword {
  year = new Date().getFullYear();
  changePasswordForm!: FormGroup;
  constructor(
    private fb: UntypedFormBuilder,
    private notification: Notification,
    private http: ChangePasswordService,
    private router: Router,
  ) { }
  ngOnInit(): void {
    this.formLogininitialize();
  }

  formLogininitialize(): FormGroup {
    return (this.changePasswordForm = this.fb.group({
      currentPassword: [null, Validators.required],
      newPassword: [null, Validators.required],
      confirmPassword: [null, Validators.required],
    }));
  }

  validForm() {
    if (this.changePasswordForm.value.newPassword !== this.changePasswordForm.value.confirmPassword) {
      this.notification.errornotication('Error', 'Las contraseñas no coinciden');
      return;
    }
    if (this.changePasswordForm.valid) {

      const data = {
        currentPassword: this.changePasswordForm.value.currentPassword,
        newPassword: this.changePasswordForm.value.newPassword,
      }

      this.http.changePassword(data).subscribe({
        next: (response: any) => {
          this.notification.successnotication('exito', response.message);
        },
        complete: () => {
          this.router.navigate(['home']);
        },
        error: (error) => {
          this.notification.errornotication('error', error.error.message);
        }
      });
    }
  }


}
