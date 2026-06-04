import { CardPaymentStrategy } from "./CardPaymentStrategy";
import { NetBankingStrategy } from "./NetbankingPaymentStrategy";
import { UpiPaymentStrategy } from "./UpiPaymentStrategy";

class PaymentFactory {
  static createPaymentMethod(type: string) {
    switch (type) {
      case "UPI":
        return new UpiPaymentStrategy();
      case "CARD":
        return new CardPaymentStrategy();
      case "NETBANKING":
        return new NetBankingStrategy();
      default:
        throw new Error("Invalid payment type");
    }
  }
}

export default PaymentFactory;