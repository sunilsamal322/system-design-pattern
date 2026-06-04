import { EmailObserver } from "./EmailObserver";
import { NotificationService } from "./NotificationService";
import { NotificationSubject } from "./NotificationSubject";
import { SmsObserver } from "./SmsObserver";

const subject = new NotificationSubject();

subject.subscribe(new EmailObserver());

subject.subscribe(new SmsObserver());

const notificationService = new NotificationService(subject);
notificationService.registerUser();
