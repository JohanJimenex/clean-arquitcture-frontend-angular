import { Routes } from '@angular/router';

import { OrderDetailPageComponent } from './presentation/pages/order-detail-page/order-detail-page.component';
import { OrderListPageComponent } from './presentation/pages/order-list-page/order-list-page.component';

export const ordersRoutes: Routes = [
  {
    path: '',
    component: OrderListPageComponent
  },
  {
    path: ':id',
    component: OrderDetailPageComponent
  }
];
