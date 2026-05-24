export class OrderId {
  constructor(private readonly value: string) {
    if (!value.trim()) {
      throw new Error('OrderId cannot be empty');
    }
  }

  public toString(): string {
    return this.value;
  }
}
