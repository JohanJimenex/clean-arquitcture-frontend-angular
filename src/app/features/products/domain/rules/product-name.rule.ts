export class ProductNameRule {
  public static ensureValid(name: string): void {
    if (name.trim().length < 3) {
      throw new Error('Product name must have at least 3 characters');
    }
  }
}
