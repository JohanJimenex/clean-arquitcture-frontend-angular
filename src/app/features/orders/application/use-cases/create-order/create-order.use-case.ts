import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Order } from '../../../domain/entities/order.entity';
import { CreateOrderPayload, OrderRepository } from '../../../domain/repositories/order.repository';

@Injectable()
export class CreateOrderUseCase {
  private readonly repository = inject(OrderRepository);

  public execute(payload: CreateOrderPayload): Observable<Order> {
    return this.repository.create(payload);
  }
}
