import { Routes } from '@angular/router';

import { ProductDetailPageComponent } from './presentation/pages/product-detail-page/product-detail-page.component';
import { ProductListPageComponent } from './presentation/pages/product-list-page/product-list-page.component';

export const productsRoutes: Routes = [
  {
    path: '',
    component: ProductListPageComponent
  },
  {
    path: ':id',
    component: ProductDetailPageComponent
  }
];
