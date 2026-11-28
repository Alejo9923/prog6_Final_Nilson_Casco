import type { Routes } from '@angular/router';

import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'pokedex',
        loadComponent: () => import('../pokedex/pokedex.page').then((m) => m.PokedexPage),
      },
      {
        path: 'equipo',
        loadComponent: () => import('../equipo/equipo.page').then((m) => m.EquipoPage),
      },
      {
        path: 'tipos',
        loadComponent: () => import('../tipos/tipos.page').then((m) => m.TiposPage),
      },
      {
        path: '',
        redirectTo: '/tabs/pokedex',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/pokedex',
    pathMatch: 'full',
  },
];
