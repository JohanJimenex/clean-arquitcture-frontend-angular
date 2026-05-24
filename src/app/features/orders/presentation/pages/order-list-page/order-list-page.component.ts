import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { EmptyStateComponent } from '../../../../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { OrderCardComponent } from '../../components/order-card/order-card.component';
import { OrdersFacade } from '../../facades/orders.facade';

@Component({
  selector: 'app-order-list-page',
  standalone: true,
  imports: [EmptyStateComponent, LoadingSpinnerComponent, OrderCardComponent],
  templateUrl: './order-list-page.component.html',
  styleUrl: './order-list-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrderListPageComponent {
  protected readonly facade = inject(OrdersFacade);
  private readonly router = inject(Router);

  constructor() {
    this.facade.loadOrders();
  }

  protected openDetail(orderId: string): void {
    void this.router.navigate(['/orders', orderId]);
  }

  protected createDemoOrder(): void {
    this.facade.createOrder({
      customerName: 'Nuevo cliente demo',
      items: [
        {
          productName: 'Aurora Chair',
          quantity: 1,
          unitPrice: 240
        }
      ]
    });
  }
}
