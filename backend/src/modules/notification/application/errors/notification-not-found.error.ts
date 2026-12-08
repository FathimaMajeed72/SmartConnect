import { ApplicationError } from "../../../../shared/errors/application.error";
import { NotificationErrorCode } from "../enums/notification-error-code.enum";

export class NotificationNotFoundError extends ApplicationError {
  constructor() {
    super(
      "Notification not found.",
      NotificationErrorCode.NOTIFICATION_NOT_FOUND,
    );
  }
}