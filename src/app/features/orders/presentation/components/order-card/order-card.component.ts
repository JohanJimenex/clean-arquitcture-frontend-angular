import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { Order } from '../../../domain/entities/order.entity';
import { OrderStatusBadgeComponent } from '../order-status-badge/order-status-badge.component';

@Component({
  selector: 'app-order-card',
  standalone: true,
  imports: [OrderStatusBadgeComponent],
  templateUrl: './order-card.component.html',
  styleUrl: './order-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrderCardComponent {
  public readonly order = input.required<Order>();
  public readonly open = output<string>();
}
