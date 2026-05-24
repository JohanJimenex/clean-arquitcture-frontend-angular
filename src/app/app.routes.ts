import { Routes } from '@angular/router';

import { PRODUCTS_PROVIDERS } from './features/products/products.providers';
import { productsRoutes } from './features/products/products.routes';
import { ORDERS_PROVIDERS } from './features/orders/orders.providers';
import { ordersRoutes } from './features/orders/orders.routes';

export const appRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'products'
  },
  {
    path: 'products',
    providers: [...PRODUCTS_PROVIDERS],
    children: productsRoutes
  },
  {
    path: 'orders',
    providers: [...ORDERS_PROVIDERS],
    children: ordersRoutes
  },
  {
    path: '**',
    redirectTo: 'products'
  }
];
