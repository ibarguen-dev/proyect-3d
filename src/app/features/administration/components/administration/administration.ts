import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { UserModal } from '../user-modal/user-modal';
import { RoleModal } from '../role-modal/role-modal';
import { AdministrationS } from '../../service/administration/administration-s';
@Component({
  selector: 'app-administration',
  imports: [UserModal, RoleModal],
  templateUrl: './administration.html',
  styleUrl: './administration.css',
})
export class Administration implements OnInit {



  @ViewChild(UserModal) userModal!: UserModal;
  @ViewChild(RoleModal) roleModal!: RoleModal;
  users = signal<any>([]);

  constructor(private http: AdministrationS) { }
  ngOnInit(): void {
    this.users
  }

  showUserModal(): void {
    this.userModal?.show();
  }

  showRoleModal(): void {
    this.roleModal?.show();
  }

  FindUsers(): void {
    this.http.FindUsers().subscribe({
      next: (res) => {
        this.users.set(res);
      },
      error: (err) => {
        console.log(err);
      },
      complete: () => {
        console.log('complete');
      }
    })
  }
}
