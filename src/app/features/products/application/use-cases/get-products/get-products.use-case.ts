import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Product } from '../../../domain/entities/product.entity';
import { ProductFilters, ProductRepository } from '../../../domain/repositories/product.repository';

@Injectable()
export class GetProductsUseCase {
  private readonly repository = inject(ProductRepository);

  public execute(filters?: ProductFilters): Observable<Product[]> {
    return this.repository.getAll(filters);
  }
}
