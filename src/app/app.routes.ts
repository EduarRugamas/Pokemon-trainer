import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'poke-home'
    },
    {
        path: '',
        loadComponent: () => import('./components/layout/layout.component').then(it => it.LayoutComponent),
        children: [
            
        ]
    }
];
