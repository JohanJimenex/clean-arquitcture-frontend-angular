import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { EmptyStateComponent } from '../../../../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { OrderSummaryComponent } from '../../components/order-summary/order-summary.component';
import { OrdersFacade } from '../../facades/orders.facade';

@Component({
  selector: 'app-order-detail-page',
  standalone: true,
  imports: [ConfirmDialogComponent, EmptyStateComponent, LoadingSpinnerComponent, OrderSummaryComponent],
  templateUrl: './order-detail-page.component.html',
  styleUrl: './order-detail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrderDetailPageComponent {
  protected readonly facade = inject(OrdersFacade);
  protected readonly dialogOpen = signal(false);
  private readonly route = inject(ActivatedRoute);

  constructor() {
    const orderId = this.route.snapshot.paramMap.get('id');

    if (orderId) {
      this.facade.loadOrder(orderId);
    }
  }

  protected requestCancel(): void {
    this.dialogOpen.set(true);
  }

  protected closeDialog(): void {
    this.dialogOpen.set(false);
  }

  protected confirmCancel(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      return;
    }

    this.facade.cancelOrder({ id, reason: 'Cancelled from demo UI' });
    this.dialogOpen.set(false);
  }
}
