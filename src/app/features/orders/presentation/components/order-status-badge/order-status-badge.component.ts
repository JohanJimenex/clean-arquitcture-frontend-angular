import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { OrderStatusValue } from '../../../domain/value-objects/order-status.value-object';

@Component({
  selector: 'app-order-status-badge',
  standalone: true,
  template: `<span class="badge" [attr.data-status]="status()">{{ status() }}</span>`,
  styles: [
    `
      .badge {
        display: inline-flex;
        padding: 8px 12px;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 800;
        text-transform: capitalize;
      }

      .badge[data-status='draft'] {
        background: rgba(75, 139, 123, 0.14);
        color: var(--secondary);
      }

      .badge[data-status='confirmed'] {
        background: rgba(240, 109, 79, 0.14);
        color: var(--accent);
      }

      .badge[data-status='shipped'] {
        background: rgba(23, 49, 62, 0.1);
        color: var(--surface-dark);
      }

      .badge[data-status='cancelled'] {
        background: rgba(119, 37, 37, 0.12);
        color: #8d3131;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrderStatusBadgeComponent {
  public readonly status = input.required<OrderStatusValue>();
}
