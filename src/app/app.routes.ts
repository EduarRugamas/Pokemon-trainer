import { Routes } from '@angular/router';

import { authGuard } from './wrapper/guard/auth/auth.guard'

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'poke-home'
    },
    {
        path: '',
        loadComponent: () => import('./components/layout/layout.component').then(it => it.LayoutComponent),
        // canActivate: [authGuard],
        children: [
            {
                path: 'register',
                loadComponent: () => import('./pages/register-trainer/register-trainer.component').then(it => it.RegisterTrainerComponent),
                children: [
                     {
                        path: '',
                        pathMatch: 'full',
                        redirectTo: 'trainer'
                    },
                    {
                        path: 'trainer',
                        loadComponent: () => import('./components/profile-trainer/profile-trainer.component').then(it => it.ProfileTrainerComponent)
                    },
                    {
                        path: 'pokemon',
                        loadComponent: () => import('./components/profile-pokemon/profile-pokemon.component').then(it => it.ProfilePokemonComponent)
                    },
                ]
            },
            {
                path: 'poke-home',
                loadComponent: () => import('./pages/home/home.component').then(it => it.HomeComponent)
            }
        ]
    }
];
