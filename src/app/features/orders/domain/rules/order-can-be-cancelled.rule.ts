import { OrderStatus } from '../value-objects/order-status.value-object';

export class OrderCanBeCancelledRule {
  public static ensure(status: OrderStatus): void {
    if (!status.canBeCancelled()) {
      throw new Error('This order can no longer be cancelled');
    }
  }
}
