import { Component, signal, computed, OnInit } from '@angular/core';
import { ClientsService } from '../../service/clients.service';
import { ActivatedRoute, Router } from '@angular/router';
import { LocalStoreService } from 'shared/services/localstore/localstore.service';
import { CardClientComponent } from 'shared/components/card-text-cliente/card-client';
import { NotDataComponent } from 'shared/components/notdata/not-data.component';

@Component({
  selector: 'app-client',
  imports: [CardClientComponent, NotDataComponent],
  templateUrl: './client.html',
  styleUrl: './client.css',
})
export class Client implements OnInit {
  originalData = signal<any[]>([]);
  searchTerm = signal<string>('');
  loading = signal<boolean>(false);

  listOfData = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const data = this.originalData();
    if (!term) {
      return data;
    }
    return data.filter((item) => item.name.toLowerCase().includes(term));
  });

  constructor(
    private http: ClientsService,
    private router: Router,
    private route: ActivatedRoute,
    private localStore: LocalStoreService,
  ) {}

  ngOnInit(): void {
    this.localSearch();
  }

  localSearch() {
    const cached = JSON.parse(this.localStore.getLocalStorage('clients') || '[]');
    console.log( cached);
    if (cached.length > 0) {
      this.originalData.set(cached);
    } else {
      this.loadClients();
    }
  }

  loadClients(): void {
    this.loading.set(true);
    this.http.allClients().subscribe({
      next: (response: any[]) => {
        this.originalData.set(response);
        this.localStore.saveLocalStorage('clients', JSON.stringify(response));
      },
      complete: () => {
        this.loading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.loading.set(false);
        const cached = JSON.parse(this.localStore.getLocalStorage('clients') || '[]');
        this.originalData.set(cached);
      },
    });
  }

  openSaveClient() {
    this.router.navigate(['../clients-save'], { relativeTo: this.route });
  }

  editModel(item: any) {
    this.router.navigate(['../clients-edit', item.id], { relativeTo: this.route });
  }

  openViewModal(item: any) {
    console.log('aca');
    this.router.navigate(['../clients-view', item.id], { relativeTo: this.route });
  }
}
