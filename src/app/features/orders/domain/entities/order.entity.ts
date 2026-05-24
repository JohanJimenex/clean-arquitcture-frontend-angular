import { OrderCanBeCancelledRule } from '../rules/order-can-be-cancelled.rule';
import { OrderMustHaveItemsRule } from '../rules/order-must-have-items.rule';
import { OrderId } from '../value-objects/order-id.value-object';
import { Money } from '../value-objects/money.value-object';
import { OrderStatus, OrderStatusValue } from '../value-objects/order-status.value-object';
import { OrderItem, OrderItemPrimitives } from './order-item.entity';

export interface OrderPrimitives {
  id: string;
  customerName: string;
  status: OrderStatusValue;
  items: OrderItemPrimitives[];
}

export class Order {
  public readonly id: OrderId;
  public readonly status: OrderStatus;

  constructor(
    id: string,
    public readonly customerName: string,
    status: OrderStatusValue,
    public readonly items: OrderItem[]
  ) {
    OrderMustHaveItemsRule.ensure(items.length);
    this.id = new OrderId(id);
    this.status = new OrderStatus(status);
  }

  public total(): Money {
    return new Money(this.items.reduce((sum, item) => sum + item.total(), 0));
  }

  public cancel(): Order {
    OrderCanBeCancelledRule.ensure(this.status);
    return new Order(this.id.toString(), this.customerName, 'cancelled', this.items);
  }

  public toPrimitives(): OrderPrimitives {
    return {
      id: this.id.toString(),
      customerName: this.customerName,
      status: this.status.toString(),
      items: this.items.map((item) => item.toPrimitives())
    };
  }
}
