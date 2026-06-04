import { CardPaymentStrategy } from "./CardPaymentStrategy";
import { NetBankingStrategy } from "./NetbankingPaymentStrategy";
import { PaymentService } from "./PaymentService";
import { UpiPaymentStrategy } from "./UpiPaymentStrategy";

new PaymentService(new UpiPaymentStrategy()).processPayment(100);
new PaymentService(new CardPaymentStrategy()).processPayment(200);
new PaymentService(new NetBankingStrategy()).processPayment(300);