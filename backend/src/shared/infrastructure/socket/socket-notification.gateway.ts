import { INotificationGateway } from "../../../modules/notification/application/interfaces/notification.gateway.interface";
import { NotificationResponse } from "../../../modules/notification/application/dtos/notification.response";

import { getIO } from "./socket.server";
import { getUserRoom } from "./socket.rooms";
import { SOCKET_EVENTS } from "./socket.events";

export class SocketNotificationGateway implements INotificationGateway {
  emitNotification(
    userId: string,
    notification: NotificationResponse,
  ): void {
    const io = getIO();

    io.to(getUserRoom(userId)).emit(
      SOCKET_EVENTS.NOTIFICATION.NEW,
      notification,
    );
  }
}