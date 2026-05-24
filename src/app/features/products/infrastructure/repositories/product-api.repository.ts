import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { ENVIRONMENT } from '../../../../core/config/environment.token';
import {
  CreateProductPayload,
  ProductFilters,
  ProductRepository,
  UpdateProductPayload
} from '../../domain/repositories/product.repository';
import { Product } from '../../domain/entities/product.entity';
import { ProductApiAdapter } from '../adapters/product-api.adapter';
import { ProductApiDatasource } from '../datasources/product-api.datasource';
import { ProductLocalDatasource } from '../datasources/product-local.datasource';
import { ProductMapper } from '../mappers/product.mapper';

@Injectable()
export class ProductApiRepository extends ProductRepository {
  private readonly config = inject(ENVIRONMENT);
  private readonly apiDatasource = inject(ProductApiDatasource);
  private readonly localDatasource = inject(ProductLocalDatasource);
  private readonly mapper = inject(ProductMapper);
  private readonly adapter = inject(ProductApiAdapter);

  public getAll(filters?: ProductFilters): Observable<Product[]> {
    const source = this.config.useMocks
      ? this.localDatasource.getAll(filters?.search, filters?.category)
      : this.apiDatasource.getAll();

    return source.pipe(map((items) => items.map((item) => this.mapper.toDomain(item))));
  }

  public getById(id: string): Observable<Product | undefined> {
    const source = this.config.useMocks
      ? this.localDatasource.getById(id)
      : this.apiDatasource.getById(id);

    return source.pipe(map((item) => item ? this.mapper.toDomain(item) : undefined));
  }

  public create(payload: CreateProductPayload): Observable<Product> {
    const request = this.adapter.toCreateRequest(payload);
    const source = this.config.useMocks
      ? this.localDatasource.create(request)
      : this.apiDatasource.create(request);

    return source.pipe(map((item) => this.mapper.toDomain(item)));
  }

  public update(payload: UpdateProductPayload): Observable<Product> {
    const request = this.adapter.toUpdateRequest(payload);
    const source = this.config.useMocks
      ? this.localDatasource.update(request)
      : this.apiDatasource.update(request);

    return source.pipe(map((item) => this.mapper.toDomain(item)));
  }
}
