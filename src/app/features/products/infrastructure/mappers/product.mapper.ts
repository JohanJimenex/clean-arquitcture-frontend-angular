import { Injectable } from '@angular/core';

import { Product } from '../../domain/entities/product.entity';
import { ProductResponseDto } from '../dtos/product-response.dto';

@Injectable()
export class ProductMapper {
  public toDomain(dto: ProductResponseDto): Product {
    return new Product(dto.id, dto.name, dto.description, dto.price, dto.category, dto.featured);
  }

  public toDto(product: Product): ProductResponseDto {
    return product.toPrimitives();
  }
}
