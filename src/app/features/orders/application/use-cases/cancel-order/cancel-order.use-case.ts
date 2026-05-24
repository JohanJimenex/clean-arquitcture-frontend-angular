import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Order } from '../../../domain/entities/order.entity';
import { CancelOrderPayload, OrderRepository } from '../../../domain/repositories/order.repository';

@Injectable()
export class CancelOrderUseCase {
  private readonly repository = inject(OrderRepository);

  public execute(payload: CancelOrderPayload): Observable<Order> {
    return this.repository.cancel(payload);
  }
}
