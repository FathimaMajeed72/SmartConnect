import { ICreateNotificationUseCase } from "../use-case-interfaces/create-notification.use-case.interface";
import { INotificationService } from "./notification.service.interface";
import { CreateNotificationRequest } from "../dtos/create-notification.request";
import { INotificationGateway } from "../interfaces/notification.gateway.interface";

export class NotificationService implements INotificationService {
  constructor(
    private readonly _createNotificationUseCase: ICreateNotificationUseCase,
    private readonly _notificationGateway: INotificationGateway,
  ) {}

  async createNotification(request: CreateNotificationRequest): Promise<void> {
    const notification = await this._createNotificationUseCase.execute(request);

    try {
      this._notificationGateway.emitNotification(request.userId, notification);
    } catch (error) {
      console.error("Failed to deliver real-time notification:", error);
    }
  }
}
