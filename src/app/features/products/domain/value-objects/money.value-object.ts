export class Money {
  constructor(private readonly amount: number, private readonly currency = 'USD') {
    if (amount < 0) {
      throw new Error('Amount cannot be negative');
    }
  }

  public value(): number {
    return this.amount;
  }

  public format(): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: this.currency,
      maximumFractionDigits: 0
    }).format(this.amount);
  }
}
