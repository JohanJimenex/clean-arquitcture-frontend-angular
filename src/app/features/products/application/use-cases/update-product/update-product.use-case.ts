import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Product } from '../../../domain/entities/product.entity';
import { ProductRepository, UpdateProductPayload } from '../../../domain/repositories/product.repository';

@Injectable()
export class UpdateProductUseCase {
  private readonly repository = inject(ProductRepository);

  public execute(payload: UpdateProductPayload): Observable<Product> {
    return this.repository.update(payload);
  }
}
