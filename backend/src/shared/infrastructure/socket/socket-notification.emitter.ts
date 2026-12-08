import { getIO } from "./socket.server";
import { getUserRoom } from "./socket.rooms";
import { SOCKET_EVENTS } from "./socket.events";

import type { NotificationEntity } from "../../../modules/notification/domain/entities/notification.entity";

export const emitNotification = (
  notification: NotificationEntity,
): void => {
  const io = getIO();

  io.to(getUserRoom(notification.userId)).emit(
    SOCKET_EVENTS.NOTIFICATION.NEW,
    notification,
  );
};