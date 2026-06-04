import { PaymentStrategy } from "./PaymentStrategy";

export class NetBankingStrategy implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Net Banking ${amount}`);
  }
}
