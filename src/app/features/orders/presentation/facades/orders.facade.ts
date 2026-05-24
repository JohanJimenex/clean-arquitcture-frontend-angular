import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { OrderApplicationService } from '../../application/services/order-application.service';
import { Order } from '../../domain/entities/order.entity';
import { CancelOrderPayload, CreateOrderPayload } from '../../domain/repositories/order.repository';

@Injectable()
export class OrdersFacade {
  private readonly applicationService = inject(OrderApplicationService);
  private readonly destroyRef = inject(DestroyRef);

  public readonly orders = signal<Order[]>([]);
  public readonly selectedOrder = signal<Order | undefined>(undefined);
  public readonly loading = signal(false);

  public loadOrders(): void {
    this.loading.set(true);

    this.applicationService.getOrders()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (orders) => {
          this.orders.set(orders);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
  }

  public loadOrder(id: string): void {
    this.loading.set(true);

    this.applicationService.getOrders()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (orders) => {
          this.selectedOrder.set(orders.find((order) => order.id.toString() === id));
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
  }

  public createOrder(payload: CreateOrderPayload): void {
    this.loading.set(true);

    this.applicationService.createOrder(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.loadOrders(),
        error: () => this.loading.set(false)
      });
  }

  public cancelOrder(payload: CancelOrderPayload): void {
    this.loading.set(true);

    this.applicationService.cancelOrder(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (order) => {
          this.selectedOrder.set(order);
          this.loadOrders();
        },
        error: () => this.loading.set(false)
      });
  }
}
