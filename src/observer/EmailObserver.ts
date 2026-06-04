import type { Observer } from "./Observer";

export class EmailObserver implements Observer {
  update(message: string): void {
    console.log("EmailObserver received message: " + message);
  }
}
