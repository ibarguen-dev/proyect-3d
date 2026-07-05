import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, UntypedFormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { Cookie } from 'shared/services/cookie/cookie';
import { LoginInterface, LoginResponseInterface } from '../../interface/loginInterface';
import { Logins } from '../../service/login/logins';
import { Notification } from 'shared/services/notification/notification';
@Component({
  standalone: true,
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  year = new Date().getFullYear();
  loginForm!: FormGroup;
  constructor(
    private fb: UntypedFormBuilder,
    private router: Router,
    private cookie: Cookie,
    private http: Logins,
    private notification: Notification
  ) { }
  ngOnInit(): void {
    this.formLogininitialize();
    this.cookie.deleteCookie();
  }

  formLogininitialize(): FormGroup {
    return (this.loginForm = this.fb.group({
      user: [null, Validators.required],
      password: [null, Validators.required],
    }));
  }

  sign(data: LoginInterface) {
    this.http.login(data).subscribe({
      next: (response) => {
        this.rediration(response);
      },
      complete: () => { },
      error: () => {
        this.notification.errornotication('Error', 'Usuario o contraseña incorrectos');

      },
    });
  }

  rediration(data: LoginResponseInterface) {
    this.cookie.saveCookie('token', data.token);
    this.cookie.saveCookie('user', data.user);
    this.cookie.saveCookie('rol', data.rol);
    this.cookie.saveCookie('name', data.name);
    this.cookie.saveCookie('userId', data.id);
    if (data.mustChangePassword || data.temporaryPassword) {
      this.notification.infonotication("Alerta", "Debe cambiar la contraseña")
      this.router.navigate(['change-password']);
    } else {
      this.router.navigate(['home']);
    }
  }

  validForm() {
    if (this.loginForm.valid) {
      this.sign(this.loginForm.value);
    }
  }


}
