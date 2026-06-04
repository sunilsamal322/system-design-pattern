import { PaymentService } from "./PaymentService";
import { PayUAdapter } from "./PayuAdapter";

const payu = new PayUGateway();

const adapter = new PayUAdapter(payu);

const paymentService = new PaymentService(adapter);

paymentService.processPayment(100);
