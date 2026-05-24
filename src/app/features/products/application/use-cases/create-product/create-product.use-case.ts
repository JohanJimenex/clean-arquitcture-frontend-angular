import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Product } from '../../../domain/entities/product.entity';
import { CreateProductPayload, ProductRepository } from '../../../domain/repositories/product.repository';

@Injectable()
export class CreateProductUseCase {
  private readonly repository = inject(ProductRepository);

  public execute(payload: CreateProductPayload): Observable<Product> {
    return this.repository.create(payload);
  }
}
