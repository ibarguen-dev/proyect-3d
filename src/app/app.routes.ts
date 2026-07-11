import { Routes } from '@angular/router';
import { tokenGuard } from 'shared/guard/token/token-guard';
import { rolGuard } from 'shared/guard/rol/rol-guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/auth/components/login/login').then((m) => m.Login)
    },
    {
        path: 'recover-password',
        loadComponent: () => import('./features/auth/components/recover-password/recover-password').then((m) => m.RecoverPassword)
    },
    {
        path: 'change-password',
        loadComponent: () => import('./features/auth/components/change-password/change-password').then((m) => m.ChangePassword)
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
            {
                path: 'clients-save',
                loadComponent: () =>
                    import('./features/client/components/client-save/client-save').then(
                        (m) => m.ClientSave
                    ),
            },
            {
                path: 'clients-edit/:id',
                loadComponent: () =>
                    import('./features/client/components/client-save/client-save').then(
                        (m) => m.ClientSave
                    ),
            },
            {
                path: 'clients-view/:id',
                loadComponent: () =>
                    import('./features/client/components/client-save/client-save').then(
                        (m) => m.ClientSave
                    ),
            },
            {
                path: 'inventory-save',
                loadComponent: () =>
                    import(
                        './features/inventory/components/inventory-save/inventory-save'
                    ).then((m) => m.InventorySave),
            },
            {
                path: 'inventory-edit/:id',
                loadComponent: () =>
                    import(
                        './features/inventory/components/inventory-save/inventory-save'
                    ).then((m) => m.InventorySave),
            },
            {
                path: 'inventory-view/:id',
                loadComponent: () =>
                    import(
                        './features/inventory/components/inventory-save/inventory-save'
                    ).then((m) => m.InventorySave),
            },
            {
                path: 'sales',
                loadComponent: () =>
                    import('./features/sales/components/sales/sales').then(
                        (m) => m.Sales
                    ),
            },
            {
                path: 'sales-save',
                loadComponent: () =>
                    import('./features/sales/components/sales-save/sales-save').then(
                        (m) => m.SalesSave
                    ),
            },
            {
                path: 'sales-edit/:id',
                loadComponent: () =>
                    import('./features/sales/components/sales-save/sales-save').then(
                        (m) => m.SalesSave
                    ),
            },
            {
                path: 'sales-view/:id',
                loadComponent: () =>
                    import('./features/sales/components/sales-save/sales-save').then(
                        (m) => m.SalesSave
                    ),
            },
            {
                path: 'administration',
                //canActivate: [rolGuard(['administradores'])],
                loadComponent: () =>
                    import('./features/administration/components/administration/administration').then(
                        (m) => m.Administration
                    ),
            }

        ],
    }
];
