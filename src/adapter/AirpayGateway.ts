import { PaymentGateway } from "./PaymentGateway";

export class AirpayGateway implements PaymentGateway {
  pay(amount: number) {
    console.log(`Airpay ${amount}`);
  }
}
