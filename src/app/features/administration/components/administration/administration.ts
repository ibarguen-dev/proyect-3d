import { Component, OnInit, signal, computed, ViewChild } from '@angular/core';
import { UserModal } from '../user-modal/user-modal';
import { AdministrationS } from '../../service/administration/administration-s';
import { CardUserComponent } from 'shared/components/card-text-usuario/card-user';
import { NotDataComponent } from 'shared/components/notdata/not-data.component';

@Component({
  selector: 'app-administration',
  providers: [AdministrationS],
  imports: [UserModal, CardUserComponent, NotDataComponent],
  templateUrl: './administration.html',
  styleUrl: './administration.css',
})
export class Administration implements OnInit {
  @ViewChild(UserModal) userModal!: UserModal;

  searchTerm = signal<string>('');
  rawData = signal<any[]>([]);

  listOfData = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const data = this.rawData();
    if (!term) {
      return data;
    }
    return data.filter((item) => {
      const name = (item.name ?? '').toString().toLowerCase();
      const user = (item.user ?? '').toString().toLowerCase();
      const roleName = (item.rol?.name ?? '').toString().toLowerCase();
      return name.includes(term) || user.includes(term) || roleName.includes(term);
    });
  });

  constructor(private http: AdministrationS) {}

  ngOnInit(): void {
    this.FindUsers();
  }

  showUserModal(): void {
    this.userModal?.show();
  }

  FindUsers(): void {
    this.http.FindUsers().subscribe({
      next: (res) => {
        const data = Array.isArray(res) ? res : [];
        this.rawData.set(data);
      },
      error: (err) => {
        console.log(err);
      },
      complete: () => {
        console.log('complete');
      },
    });
  }

  onEditUser(item: any): void {
    console.log('edit user', item);
    this.userModal?.show();
  }

  onViewUser(item: any): void {
    console.log('view user', item);
  }

  onDeleteUser(item: any): void {
    console.log('delete user', item);
  }
}
