export class OrderMustHaveItemsRule {
  public static ensure(itemsCount: number): void {
    if (itemsCount <= 0) {
      throw new Error('An order must have at least one item');
    }
  }
}
