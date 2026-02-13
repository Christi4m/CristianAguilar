import { Routes } from '@angular/router';

/**
 * Rutas del módulo de productos
 * Optimizado con lazy loading y metadata
 */
export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/products-list/products-list.component').then(
        (m) => m.ProductsListComponent,
      ),
    title: 'Productos | Banco',
    data: { preload: true },
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/product-form/product-form.component').then(
        (m) => m.ProductFormComponent,
      ),
    title: 'Crear Producto | Banco',
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./pages/product-form/product-form.component').then(
        (m) => m.ProductFormComponent,
      ),
    title: 'Editar Producto | Banco',
  },
];
