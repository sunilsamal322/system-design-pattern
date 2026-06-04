import { PaymentStrategy } from "./PaymentStrategy";

export class UpiPaymentStrategy implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`UPI Payment ${amount}`);
  }
}
