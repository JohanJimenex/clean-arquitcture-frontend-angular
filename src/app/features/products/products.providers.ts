import { Provider } from '@angular/core';

import { ProductApplicationService } from './application/services/product-application.service';
import { CreateProductUseCase } from './application/use-cases/create-product/create-product.use-case';
import { GetProductsUseCase } from './application/use-cases/get-products/get-products.use-case';
import { UpdateProductUseCase } from './application/use-cases/update-product/update-product.use-case';
import { ProductRepository } from './domain/repositories/product.repository';
import { ProductApiAdapter } from './infrastructure/adapters/product-api.adapter';
import { ProductApiDatasource } from './infrastructure/datasources/product-api.datasource';
import { ProductLocalDatasource } from './infrastructure/datasources/product-local.datasource';
import { ProductMapper } from './infrastructure/mappers/product.mapper';
import { ProductApiRepository } from './infrastructure/repositories/product-api.repository';
import { ProductsFacade } from './presentation/facades/products.facade';

export const PRODUCTS_PROVIDERS: Provider[] = [
  ProductApplicationService,
  GetProductsUseCase,
  CreateProductUseCase,
  UpdateProductUseCase,
  ProductApiAdapter,
  ProductApiDatasource,
  ProductLocalDatasource,
  ProductMapper,
  ProductApiRepository,
  ProductsFacade,
  {
    provide: ProductRepository,
    useExisting: ProductApiRepository
  }
];
