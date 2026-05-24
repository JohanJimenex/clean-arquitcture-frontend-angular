import { Injectable } from '@angular/core';

import {
  CreateProductPayload,
  UpdateProductPayload
} from '../../domain/repositories/product.repository';
import { CreateProductRequestDto } from '../dtos/create-product-request.dto';
import { UpdateProductRequestDto } from '../dtos/update-product-request.dto';

@Injectable()
export class ProductApiAdapter {
  public toCreateRequest(payload: CreateProductPayload): CreateProductRequestDto {
    return { ...payload };
  }

  public toUpdateRequest(payload: UpdateProductPayload): UpdateProductRequestDto {
    return { ...payload };
  }
}
