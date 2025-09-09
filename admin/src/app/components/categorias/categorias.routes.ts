import { Route, Routes } from "@angular/router";

export const categoriasRoutes:Routes=[
    {
        path: '',
        redirectTo: 'categoria',
        pathMatch: 'full'
    },
    {
        path: 'categoria',
        loadComponent: () => import('./categorias/categorias').then((m) => m.Categorias)

    },
    {
        path: '**',
        redirectTo: 'categoria',
        pathMatch: 'full'
    }
]