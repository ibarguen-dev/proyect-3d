import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, UntypedFormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Cookie } from 'shared/services/cookie/cookie';
import { LoginInterface, LoginResponseInterface } from '../../interface/loginInterface';
import { Logins } from '../../service/logins';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [ReactiveFormsModule],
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
        console.log('error');
        // this.notification.Errornotication(
        //   MessagesTitle.ERROR,
        //   MessagesSign.MESSAGE
        // );
      },
    });
  }

  rediration(data: LoginResponseInterface) {
    this.cookie.saveCookie('token', data.token);
    this.cookie.saveCookie('user', data.user);
    this.cookie.saveCookie('rol', data.rol);
    this.cookie.saveCookie('name', data.name);
    this.cookie.saveCookie('userId', data.id);
    this.router.navigate(['home']);
  }

  validForm() {
    if (this.loginForm.valid) {
      this.sign(this.loginForm.value);
    }
  }


}
