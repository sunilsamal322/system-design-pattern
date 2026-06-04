import { NotificationSubject } from "./NotificationSubject";

class NotificationService {
  constructor(private subject: NotificationSubject) {}

  registerUser() {
    this.subject.notify("New user registered");
  }
}

export { NotificationService };
