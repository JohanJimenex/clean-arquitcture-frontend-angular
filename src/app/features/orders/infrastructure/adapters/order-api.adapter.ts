import { Injectable } from '@angular/core';

import { CancelOrderPayload, CreateOrderPayload } from '../../domain/repositories/order.repository';
import { CancelOrderRequestDto } from '../dtos/cancel-order-request.dto';
import { CreateOrderRequestDto } from '../dtos/create-order-request.dto';

@Injectable()
export class OrderApiAdapter {
  public toCreateRequest(payload: CreateOrderPayload): CreateOrderRequestDto {
    return {
      customerName: payload.customerName,
      items: payload.items.map((item) => ({ ...item }))
    };
  }

  public toCancelRequest(payload: CancelOrderPayload): CancelOrderRequestDto {
    return { ...payload };
  }
}
