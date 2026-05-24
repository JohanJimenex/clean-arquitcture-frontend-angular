import { Observable } from 'rxjs';

import { Order } from '../entities/order.entity';

export interface CreateOrderPayload {
  customerName: string;
  items: Array<{
    productName: string;
    quantity: number;
    unitPrice: number;
  }>;
}

export interface CancelOrderPayload {
  id: string;
  reason: string;
}

export abstract class OrderRepository {
  public abstract getAll(): Observable<Order[]>;
  public abstract getById(id: string): Observable<Order | undefined>;
  public abstract create(payload: CreateOrderPayload): Observable<Order>;
  public abstract cancel(payload: CancelOrderPayload): Observable<Order>;
}
