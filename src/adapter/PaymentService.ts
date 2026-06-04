import { PaymentGateway } from "./PaymentGateway";

export class PaymentService {
  constructor(private gateway: PaymentGateway) {}

  processPayment(amount: number) {
    this.gateway.pay(amount);
  }
}
