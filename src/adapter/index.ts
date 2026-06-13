import { PaymentService } from "./PaymentService";
import { PayUAdapter } from "./PayUAdapter";

const payu = new PayUGateway();

const adapter = new PayUAdapter(payu);

const paymentService = new PaymentService(adapter);

paymentService.processPayment(100);
