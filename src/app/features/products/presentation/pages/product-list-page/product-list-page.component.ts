import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { EmptyStateComponent } from '../../../../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductFiltersComponent } from '../../components/product-filters/product-filters.component';
import { ProductFormComponent } from '../../components/product-form/product-form.component';
import { ProductsFacade } from '../../facades/products.facade';

@Component({
  selector: 'app-product-list-page',
  standalone: true,
  imports: [
    EmptyStateComponent,
    LoadingSpinnerComponent,
    ProductCardComponent,
    ProductFiltersComponent,
    ProductFormComponent
  ],
  templateUrl: './product-list-page.component.html',
  styleUrl: './product-list-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductListPageComponent {
  protected readonly facade = inject(ProductsFacade);
  private readonly router = inject(Router);

  constructor() {
    this.facade.loadProducts();
  }

  protected openDetail(productId: string): void {
    void this.router.navigate(['/products', productId]);
  }
}
