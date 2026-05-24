export interface OrderItemPrimitives {
  productName: string;
  quantity: number;
  unitPrice: number;
}

export class OrderItem {
  constructor(
    public readonly productName: string,
    public readonly quantity: number,
    public readonly unitPrice: number
  ) {}

  public total(): number {
    return this.quantity * this.unitPrice;
  }

  public toPrimitives(): OrderItemPrimitives {
    return {
      productName: this.productName,
      quantity: this.quantity,
      unitPrice: this.unitPrice
    };
  }
}
