import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { ENVIRONMENT } from '../../../../core/config/environment.token';
import { Order } from '../../domain/entities/order.entity';
import { CancelOrderPayload, CreateOrderPayload, OrderRepository } from '../../domain/repositories/order.repository';
import { OrderApiAdapter } from '../adapters/order-api.adapter';
import { OrderApiDatasource } from '../datasources/order-api.datasource';
import { OrderLocalDatasource } from '../datasources/order-local.datasource';
import { OrderMapper } from '../mappers/order.mapper';

@Injectable()
export class OrderApiRepository extends OrderRepository {
  private readonly config = inject(ENVIRONMENT);
  private readonly apiDatasource = inject(OrderApiDatasource);
  private readonly localDatasource = inject(OrderLocalDatasource);
  private readonly mapper = inject(OrderMapper);
  private readonly adapter = inject(OrderApiAdapter);

  public getAll(): Observable<Order[]> {
    const source = this.config.useMocks ? this.localDatasource.getAll() : this.apiDatasource.getAll();
    return source.pipe(map((items) => items.map((item) => this.mapper.toDomain(item))));
  }

  public getById(id: string): Observable<Order | undefined> {
    const source = this.config.useMocks ? this.localDatasource.getById(id) : this.apiDatasource.getById(id);
    return source.pipe(map((item) => item ? this.mapper.toDomain(item) : undefined));
  }

  public create(payload: CreateOrderPayload): Observable<Order> {
    const request = this.adapter.toCreateRequest(payload);
    const source = this.config.useMocks ? this.localDatasource.create(request) : this.apiDatasource.create(request);
    return source.pipe(map((item) => this.mapper.toDomain(item)));
  }

  public cancel(payload: CancelOrderPayload): Observable<Order> {
    const request = this.adapter.toCancelRequest(payload);
    const source = this.config.useMocks ? this.localDatasource.cancel(request) : this.apiDatasource.cancel(request);
    return source.pipe(map((item) => this.mapper.toDomain(item)));
  }
}
