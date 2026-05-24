import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiClientService } from '../../../../core/http/api-client.service';
import { CancelOrderRequestDto } from '../dtos/cancel-order-request.dto';
import { CreateOrderRequestDto } from '../dtos/create-order-request.dto';
import { OrderResponseDto } from '../dtos/order-response.dto';

@Injectable()
export class OrderApiDatasource {
  private readonly apiClient = inject(ApiClientService);

  public getAll(): Observable<OrderResponseDto[]> {
    return this.apiClient.get<OrderResponseDto[]>('/orders');
  }

  public getById(id: string): Observable<OrderResponseDto> {
    return this.apiClient.get<OrderResponseDto>(`/orders/${id}`);
  }

  public create(payload: CreateOrderRequestDto): Observable<OrderResponseDto> {
    return this.apiClient.post<OrderResponseDto, CreateOrderRequestDto>('/orders', payload);
  }

  public cancel(payload: CancelOrderRequestDto): Observable<OrderResponseDto> {
    return this.apiClient.patch<OrderResponseDto, CancelOrderRequestDto>(`/orders/${payload.id}/cancel`, payload);
  }
}
