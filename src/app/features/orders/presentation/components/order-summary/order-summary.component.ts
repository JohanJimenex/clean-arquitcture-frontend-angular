import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Order } from '../../../domain/entities/order.entity';
import { OrderStatusBadgeComponent } from '../order-status-badge/order-status-badge.component';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [OrderStatusBadgeComponent],
  templateUrl: './order-summary.component.html',
  styleUrl: './order-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrderSummaryComponent {
  public readonly order = input.required<Order>();
}
