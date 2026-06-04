import type { Observer } from "./Observer";

export class SmsObserver implements Observer {
  update(message: string): void {
    console.log("SmsObserver received message: " + message);
  }
}
