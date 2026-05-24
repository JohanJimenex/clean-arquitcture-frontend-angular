import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Order } from '../../domain/entities/order.entity';
import { CancelOrderPayload, CreateOrderPayload } from '../../domain/repositories/order.repository';
import { CancelOrderUseCase } from '../use-cases/cancel-order/cancel-order.use-case';
import { CreateOrderUseCase } from '../use-cases/create-order/create-order.use-case';
import { GetOrdersUseCase } from '../use-cases/get-orders/get-orders.use-case';

@Injectable()
export class OrderApplicationService {
  private readonly getOrdersUseCase = inject(GetOrdersUseCase);
  private readonly createOrderUseCase = inject(CreateOrderUseCase);
  private readonly cancelOrderUseCase = inject(CancelOrderUseCase);

  public getOrders(): Observable<Order[]> {
    return this.getOrdersUseCase.execute();
  }

  public createOrder(payload: CreateOrderPayload): Observable<Order> {
    return this.createOrderUseCase.execute(payload);
  }

  public cancelOrder(payload: CancelOrderPayload): Observable<Order> {
    return this.cancelOrderUseCase.execute(payload);
  }
}
