import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Product } from '../../domain/entities/product.entity';
import {
  CreateProductPayload,
  ProductFilters,
  UpdateProductPayload
} from '../../domain/repositories/product.repository';
import { CreateProductUseCase } from '../use-cases/create-product/create-product.use-case';
import { GetProductsUseCase } from '../use-cases/get-products/get-products.use-case';
import { UpdateProductUseCase } from '../use-cases/update-product/update-product.use-case';

@Injectable()
export class ProductApplicationService {
  private readonly getProductsUseCase = inject(GetProductsUseCase);
  private readonly createProductUseCase = inject(CreateProductUseCase);
  private readonly updateProductUseCase = inject(UpdateProductUseCase);

  public getProducts(filters?: ProductFilters): Observable<Product[]> {
    return this.getProductsUseCase.execute(filters);
  }

  public createProduct(payload: CreateProductPayload): Observable<Product> {
    return this.createProductUseCase.execute(payload);
  }

  public updateProduct(payload: UpdateProductPayload): Observable<Product> {
    return this.updateProductUseCase.execute(payload);
  }
}
