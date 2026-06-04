import { PaymentStrategy } from "./PaymentStrategy";

export class CardPaymentStrategy implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Card Payment ${amount}`);
  }
}
