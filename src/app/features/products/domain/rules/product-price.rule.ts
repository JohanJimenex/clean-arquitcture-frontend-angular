export class ProductPriceRule {
  public static ensureValid(price: number): void {
    if (price <= 0) {
      throw new Error('Product price must be greater than zero');
    }
  }
}
