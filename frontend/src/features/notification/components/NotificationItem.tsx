import { useMarkNotificationAsRead } from "../hooks/useMarkNotificationAsRead";
import type { Notification } from "../types/notification.types";

interface NotificationItemProps {
  notification: Notification;
  onClick?: (notification: Notification) => void;
}

export default function NotificationItem({
  notification,
  onClick,
}: NotificationItemProps) {
  const { mutate: markAsRead, isPending } =
    useMarkNotificationAsRead();

  const handleClick = () => {
    if (!notification.isRead) {
      markAsRead(notification.id);
    }

    onClick?.(notification);
  };

  const formattedDate = notification.createdAt
    ? new Date(notification.createdAt).toLocaleString()
    : "";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className={`w-full border-b p-4 text-left transition-colors hover:bg-muted/70 ${
        !notification.isRead ? "bg-muted/50" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold">
            {notification.title}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            {notification.message}
          </p>

          {formattedDate && (
            <p className="mt-2 text-xs text-muted-foreground">
              {formattedDate}
            </p>
          )}
        </div>

        {!notification.isRead && (
          <span
            className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary"
            aria-label="Unread"
          />
        )}
      </div>
    </button>
  );
}