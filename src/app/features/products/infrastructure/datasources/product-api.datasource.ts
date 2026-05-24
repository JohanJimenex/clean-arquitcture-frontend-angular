import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiClientService } from '../../../../core/http/api-client.service';
import { CreateProductRequestDto } from '../dtos/create-product-request.dto';
import { ProductResponseDto } from '../dtos/product-response.dto';
import { UpdateProductRequestDto } from '../dtos/update-product-request.dto';

@Injectable()
export class ProductApiDatasource {
  private readonly apiClient = inject(ApiClientService);

  public getAll(): Observable<ProductResponseDto[]> {
    return this.apiClient.get<ProductResponseDto[]>('/products');
  }

  public getById(id: string): Observable<ProductResponseDto> {
    return this.apiClient.get<ProductResponseDto>(`/products/${id}`);
  }

  public create(payload: CreateProductRequestDto): Observable<ProductResponseDto> {
    return this.apiClient.post<ProductResponseDto, CreateProductRequestDto>('/products', payload);
  }

  public update(payload: UpdateProductRequestDto): Observable<ProductResponseDto> {
    return this.apiClient.patch<ProductResponseDto, UpdateProductRequestDto>(`/products/${payload.id}`, payload);
  }
}
