import { PaymentStrategy } from "./PaymentStrategy";

class PaymentService {
  constructor(private paymentStrategy: PaymentStrategy) {}

  processPayment(amount: number): void {
    this.paymentStrategy.pay(amount);
  }
}

export { PaymentService };
