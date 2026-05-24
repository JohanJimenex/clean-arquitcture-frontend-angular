import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { Product } from '../../domain/entities/product.entity';
import {
  CreateProductPayload,
  ProductFilters,
  UpdateProductPayload
} from '../../domain/repositories/product.repository';
import { ProductApplicationService } from '../../application/services/product-application.service';

@Injectable()
export class ProductsFacade {
  private readonly applicationService = inject(ProductApplicationService);
  private readonly destroyRef = inject(DestroyRef);

  public readonly products = signal<Product[]>([]);
  public readonly selectedProduct = signal<Product | undefined>(undefined);
  public readonly loading = signal(false);
  public readonly filters = signal<ProductFilters>({});

  public loadProducts(filters: ProductFilters = this.filters()): void {
    this.loading.set(true);
    this.filters.set(filters);

    this.applicationService.getProducts(filters)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (products) => {
          this.products.set(products);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
  }

  public loadProduct(id: string): void {
    this.loading.set(true);

    this.applicationService.getProducts(this.filters())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (products) => {
          this.selectedProduct.set(products.find((product) => product.id.toString() === id));
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
  }

  public createProduct(payload: CreateProductPayload): void {
    this.loading.set(true);

    this.applicationService.createProduct(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.loadProducts(this.filters());
        },
        error: () => this.loading.set(false)
      });
  }

  public updateProduct(payload: UpdateProductPayload): void {
    this.loading.set(true);

    this.applicationService.updateProduct(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (product) => {
          this.selectedProduct.set(product);
          this.loadProducts(this.filters());
        },
        error: () => this.loading.set(false)
      });
  }
}
