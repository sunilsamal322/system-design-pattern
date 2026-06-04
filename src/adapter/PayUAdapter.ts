import { PaymentGateway } from "./PaymentGateway";

export class PayUAdapter implements PaymentGateway {
  constructor(private payu: PayUGateway) {}

  pay(amount: number) {
    this.payu.makePayment(amount);
  }
}
