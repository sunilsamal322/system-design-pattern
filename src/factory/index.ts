import PaymentFactory from "./PaymentFactory";

const strategy =
  PaymentFactory.createPaymentMethod(
    'UPI'
  );

strategy.pay(1000);