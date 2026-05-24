export class ProductId {
  constructor(private readonly value: string) {
    if (!value.trim()) {
      throw new Error('ProductId cannot be empty');
    }
  }

  public toString(): string {
    return this.value;
  }
}
