import { ChangeDetectionStrategy, Component, effect, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Product } from '../../../domain/entities/product.entity';
import { CreateProductPayload } from '../../../domain/repositories/product.repository';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductFormComponent {
  public readonly product = input<Product | undefined>(undefined);
  public readonly save = output<CreateProductPayload>();

  protected readonly form = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    price: [120, [Validators.required, Validators.min(1)]],
    category: ['Furniture', Validators.required],
    featured: [false]
  });

  constructor(private readonly formBuilder: FormBuilder) {
    effect(() => {
      const product = this.product();

      if (!product) {
        this.form.reset({
          name: '',
          description: '',
          price: 120,
          category: 'Furniture',
          featured: false
        });
        return;
      }

      this.form.patchValue({
        name: product.name,
        description: product.description,
        price: product.price.value(),
        category: product.category,
        featured: product.featured
      });
    });
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.save.emit(this.form.getRawValue() as CreateProductPayload);
  }
}
