import { Routes } from '@angular/router';

/**
 * Rutas de la aplicación
 * Equivalente al App.routes.tsx del proyecto React
 */
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full',
  },
  {
    path: 'products',
    loadChildren: () =>
      import('./features/products/products.routes').then(
        (m) => m.PRODUCTS_ROUTES,
      ),
  },
  {
    path: '**',
    redirectTo: 'products',
  },
];
