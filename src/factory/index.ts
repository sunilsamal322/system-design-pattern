interface PaymentStrategy {
  pay(amount: number): void;
}

// Concrete implementation
class UpiPaymentStrategy implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount} by upi`);
  }
}

class NetBankingPaymentStrategy implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount} by net banking`);
  }
}

class CardPaymentStrategy implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount} by card`);
  }
}

// Factory object creation
class PaymentFactory {
  public createPayment(method: string): PaymentStrategy {
    switch (method) {
      case "upi":
        return new UpiPaymentStrategy();
      case "netbanking":
        return new NetBankingPaymentStrategy();
      case "card":
        return new CardPaymentStrategy();
      default:
        throw new Error("payment method not supported");
    }
  }
}

// Usage
new PaymentFactory().createPayment("upi").pay(1000);
