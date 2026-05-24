import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

import { CancelOrderRequestDto } from '../dtos/cancel-order-request.dto';
import { CreateOrderRequestDto } from '../dtos/create-order-request.dto';
import { OrderResponseDto } from '../dtos/order-response.dto';

@Injectable()
export class OrderLocalDatasource {
  private readonly orders = signal<OrderResponseDto[]>([
    {
      id: 'ord-001',
      customerName: 'Studio Norte',
      status: 'confirmed',
      items: [
        { productName: 'Aurora Chair', quantity: 2, unitPrice: 240 },
        { productName: 'Atlas Lamp', quantity: 1, unitPrice: 120 }
      ]
    },
    {
      id: 'ord-002',
      customerName: 'Casa Delta',
      status: 'shipped',
      items: [
        { productName: 'Drift Shelf', quantity: 3, unitPrice: 180 }
      ]
    }
  ]);

  public getAll(): Observable<OrderResponseDto[]> {
    return of(this.orders()).pipe(delay(180));
  }

  public getById(id: string): Observable<OrderResponseDto | undefined> {
    return of(this.orders().find((order) => order.id === id)).pipe(delay(120));
  }

  public create(payload: CreateOrderRequestDto): Observable<OrderResponseDto> {
    const created: OrderResponseDto = {
      id: `ord-${Date.now()}`,
      customerName: payload.customerName,
      status: 'draft',
      items: payload.items
    };

    this.orders.update((items) => [created, ...items]);

    return of(created).pipe(delay(150));
  }

  public cancel(payload: CancelOrderRequestDto): Observable<OrderResponseDto> {
    const current = this.orders().find((order) => order.id === payload.id);

    if (!current) {
      throw new Error('Order not found');
    }

    const cancelled: OrderResponseDto = {
      ...current,
      status: 'cancelled'
    };

    this.orders.update((items) => items.map((item) => item.id === payload.id ? cancelled : item));

    return of(cancelled).pipe(delay(120));
  }
}
