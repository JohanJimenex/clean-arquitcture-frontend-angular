import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Order } from '../../../domain/entities/order.entity';
import { OrderRepository } from '../../../domain/repositories/order.repository';

@Injectable()
export class GetOrdersUseCase {
  private readonly repository = inject(OrderRepository);

  public execute(): Observable<Order[]> {
    return this.repository.getAll();
  }
}
