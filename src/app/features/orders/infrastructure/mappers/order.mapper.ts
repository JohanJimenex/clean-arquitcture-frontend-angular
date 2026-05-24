import { Injectable } from '@angular/core';

import { Order } from '../../domain/entities/order.entity';
import { OrderItem } from '../../domain/entities/order-item.entity';
import { OrderResponseDto } from '../dtos/order-response.dto';

@Injectable()
export class OrderMapper {
  public toDomain(dto: OrderResponseDto): Order {
    return new Order(
      dto.id,
      dto.customerName,
      dto.status,
      dto.items.map((item) => new OrderItem(item.productName, item.quantity, item.unitPrice))
    );
  }
}
