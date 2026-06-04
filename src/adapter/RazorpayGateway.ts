import { PaymentGateway } from "./PaymentGateway";

export class RazorpayGateway implements PaymentGateway {
  pay(amount: number) {
    console.log(`Razorpay ${amount}`);
  }
}
