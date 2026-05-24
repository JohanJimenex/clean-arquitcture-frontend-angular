import { OrderStatusValue } from '../../domain/value-objects/order-status.value-object';
import { OrderItemResponseDto } from './order-item-response.dto';

export interface OrderResponseDto {
  id: string;
  customerName: string;
  status: OrderStatusValue;
  items: OrderItemResponseDto[];
}
