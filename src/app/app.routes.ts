import { Routes } from '@angular/router';
import { tokenGuard } from 'shared/guard/token/token-guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/login/components/login/login').then((m) => m.Login)
    },
    {
        path: 'home',
        loadComponent: () => import('./layout/components/layout/layout').then((m) => m.Layout),
        canActivate: [tokenGuard],
        children: [
            {
                path: '',
                canActivate: [tokenGuard],
                loadComponent: () =>
                    import('./features/home/component/home/home').then(
                        (m) => m.Home
                    ),
            },
            {
                path: 'index',
                loadComponent: () =>
                    import('./features/home/component/home/home').then(
                        (m) => m.Home
                    ),
            },
            {
                path: 'inventory',
                loadComponent: () =>
                    import(
                        './features/inventory/components/inventory/inventory'
                    ).then((m) => m.Inventory),
            },
            {
                path: 'clients', // Placeholder
                loadComponent: () =>
                    import('./features/client/components/client/client').then(
                        (m) => m.Client
                    ),
            },
            //   {
            //     path: 'clients-save',
            //     loadComponent: () =>
            //       import('./features/client/components/client-modal/client-modal.component').then(
            //         (m) => m.ClientModalComponent
            //       ),
            //   },
            //   {
            //     path: 'clients-edit/:id',
            //     loadComponent: () =>
            //       import('./features/client/components/client-modal/client-modal.component').then(
            //         (m) => m.ClientModalComponent
            //       ),
            //   },
            //   {
            //     path: 'clients-view/:id',
            //     loadComponent: () =>
            //       import('./features/client/components/client-modal/client-modal.component').then(
            //         (m) => m.ClientModalComponent
            //       ),
            //   },
            //   {
            //     path: 'inventory-save',
            //     loadComponent: () =>
            //       import(
            //         './features/inventory/components/save-inventory/save-inventory.component'
            //       ).then((m) => m.SaveInventoryComponent),
            //   },
            //   {
            //     path: 'inventory-edit/:id',
            //     loadComponent: () =>
            //       import(
            //         './features/inventory/components/save-inventory/save-inventory.component'
            //       ).then((m) => m.SaveInventoryComponent),
            //   },
            //   {
            //     path: 'inventory-view/:id',
            //     loadComponent: () =>
            //       import(
            //         './features/inventory/components/save-inventory/save-inventory.component'
            //       ).then((m) => m.SaveInventoryComponent),
            //   },
            {
                path: 'sales',
                loadComponent: () =>
                    import('./features/sales/components/sales/sales').then(
                        (m) => m.Sales
                    ),
            },
            //   {
            //     path: 'sales-save',
            //     loadComponent: () =>
            //       import('./features/sales/components/save-sales/save-sales.component').then(
            //         (m) => m.SaveSalesComponent
            //       ),
            //   },
            //   {
            //     path: 'sales-edit/:id',
            //     loadComponent: () =>
            //       import('./features/sales/components/save-sales/save-sales.component').then(
            //         (m) => m.SaveSalesComponent
            //       ),
            //   },
            //   {
            //     path: 'sales-view/:id',
            //     loadComponent: () =>
            //       import('./features/sales/components/save-sales/save-sales.component').then(
            //         (m) => m.SaveSalesComponent
            //       ),
            //   }

        ],
    }
];
