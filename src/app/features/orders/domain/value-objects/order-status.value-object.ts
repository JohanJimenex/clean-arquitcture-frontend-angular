export type OrderStatusValue = 'draft' | 'confirmed' | 'shipped' | 'cancelled';

export class OrderStatus {
  constructor(private readonly value: OrderStatusValue) {}

  public toString(): OrderStatusValue {
    return this.value;
  }

  public canBeCancelled(): boolean {
    return this.value === 'draft' || this.value === 'confirmed';
  }
}
