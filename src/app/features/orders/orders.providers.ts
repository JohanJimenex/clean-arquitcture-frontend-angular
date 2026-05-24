import { Provider } from '@angular/core';

import { OrderApplicationService } from './application/services/order-application.service';
import { CancelOrderUseCase } from './application/use-cases/cancel-order/cancel-order.use-case';
import { CreateOrderUseCase } from './application/use-cases/create-order/create-order.use-case';
import { GetOrdersUseCase } from './application/use-cases/get-orders/get-orders.use-case';
import { OrderRepository } from './domain/repositories/order.repository';
import { OrderApiAdapter } from './infrastructure/adapters/order-api.adapter';
import { OrderApiDatasource } from './infrastructure/datasources/order-api.datasource';
import { OrderLocalDatasource } from './infrastructure/datasources/order-local.datasource';
import { OrderMapper } from './infrastructure/mappers/order.mapper';
import { OrderApiRepository } from './infrastructure/repositories/order-api.repository';
import { OrdersFacade } from './presentation/facades/orders.facade';

export const ORDERS_PROVIDERS: Provider[] = [
  OrderApplicationService,
  GetOrdersUseCase,
  CreateOrderUseCase,
  CancelOrderUseCase,
  OrderApiAdapter,
  OrderApiDatasource,
  OrderLocalDatasource,
  OrderMapper,
  OrderApiRepository,
  OrdersFacade,
  {
    provide: OrderRepository,
    useExisting: OrderApiRepository
  }
];
