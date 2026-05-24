import { OrderItemResponseDto } from './order-item-response.dto';

export interface CreateOrderRequestDto {
  customerName: string;
  items: OrderItemResponseDto[];
}
