import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { EmptyStateComponent } from '../../../../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { ProductFormComponent } from '../../components/product-form/product-form.component';
import { ProductsFacade } from '../../facades/products.facade';

@Component({
  selector: 'app-product-detail-page',
  standalone: true,
  imports: [EmptyStateComponent, LoadingSpinnerComponent, ProductFormComponent],
  templateUrl: './product-detail-page.component.html',
  styleUrl: './product-detail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductDetailPageComponent {
  protected readonly facade = inject(ProductsFacade);
  private readonly route = inject(ActivatedRoute);

  constructor() {
    const productId = this.route.snapshot.paramMap.get('id');

    if (productId) {
      this.facade.loadProduct(productId);
    }
  }

  protected save(payload: {
    name: string;
    description: string;
    price: number;
    category: string;
    featured: boolean;
  }): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      return;
    }

    this.facade.updateProduct({ id, ...payload });
  }
}
