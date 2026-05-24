import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ProductFilters } from '../../../domain/repositories/product.repository';

@Component({
  selector: 'app-product-filters',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './product-filters.component.html',
  styleUrl: './product-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductFiltersComponent {
  public readonly search = input('');
  public readonly category = input('');
  public readonly apply = output<ProductFilters>();

  protected draftSearch = '';
  protected draftCategory = '';

  protected submit(): void {
    this.apply.emit({
      search: this.draftSearch,
      category: this.draftCategory
    });
  }
}
