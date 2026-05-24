import { ProductNameRule } from '../rules/product-name.rule';
import { ProductPriceRule } from '../rules/product-price.rule';
import { ProductId } from '../value-objects/product-id.value-object';
import { Money } from '../value-objects/money.value-object';

export interface ProductPrimitives {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  featured: boolean;
}

export class Product {
  public readonly id: ProductId;
  public readonly price: Money;

  constructor(
    id: string,
    public readonly name: string,
    public readonly description: string,
    price: number,
    public readonly category: string,
    public readonly featured: boolean
  ) {
    ProductNameRule.ensureValid(name);
    ProductPriceRule.ensureValid(price);

    this.id = new ProductId(id);
    this.price = new Money(price);
  }

  public update(details: Omit<ProductPrimitives, 'id'>): Product {
    return new Product(
      this.id.toString(),
      details.name,
      details.description,
      details.price,
      details.category,
      details.featured
    );
  }

  public toPrimitives(): ProductPrimitives {
    return {
      id: this.id.toString(),
      name: this.name,
      description: this.description,
      price: this.price.value(),
      category: this.category,
      featured: this.featured
    };
  }
}
