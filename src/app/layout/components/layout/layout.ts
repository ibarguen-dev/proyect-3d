import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterModule, Router } from '@angular/router';
import { Cookie } from 'shared/services/cookie/cookie';
// import { NzButtonModule } from 'ng-zorro-antd/button';
// import { NzLayoutModule } from 'ng-zorro-antd/layout';
// import { NzIconModule } from 'ng-zorro-antd/icon';
// import { NzMenuModule } from 'ng-zorro-antd/menu';
// import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { ruta } from 'shared/data/dataGlobal';
@Component({
  selector: 'app-layout',
  imports: [
    // NzMenuModule,
    // NzToolTipModule,
    // NzIconModule,
    // NzLayoutModule,
    RouterOutlet,
    RouterModule,
    // NzButtonModule,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout implements OnInit {
  name!: string;
  logo!: string
  rutas = ruta;
  constructor(private router: Router, private cookie: Cookie) { }
  ngOnInit(): void {
    this.name = this.getName().toUpperCase();
    this.logo = this.name[0] + this.name[this.name.length - 1].toUpperCase();
  }
  isCollapsed = false;
  isOpen = false;
  toggleCollapsed(): void {
    this.isCollapsed = !this.isCollapsed;
  }
  home() {
    this.router.navigate(['/home/']);
  }
  close() {
    this.cookie.deleteCookie();
    this.router.navigate(['/']);
    localStorage.clear();
  }

  toggleNavbar() {
    this.isOpen = !this.isOpen;
  }

  getName(): string {
    return this.cookie.getCookie('name');
  }
}
