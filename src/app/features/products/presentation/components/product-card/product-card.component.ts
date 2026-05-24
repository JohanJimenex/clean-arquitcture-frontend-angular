import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { Product } from '../../../domain/entities/product.entity';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductCardComponent {
  public readonly product = input.required<Product>();
  public readonly open = output<string>();
}
