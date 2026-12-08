import { CheckCheck, Bell, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/shared/ui/button";

import { useParent } from "@/features/parent/context/use-parent";
import { useNotifications } from "../hooks/useNotifications";
import { useMarkAllNotificationsAsRead } from "../hooks/useMarkAllNotificationsAsRead";

import NotificationItem from "./NotificationItem";
import type { Notification } from "../types/notification.types";
import { useUnreadNotificationCount } from "../hooks/useUnreadNotificationCount";
import { useState } from "react";

type NotificationTab = "UNREAD" | "ALL";

export default function NotificationDropdown() {
  const [activeTab, setActiveTab] = useState<NotificationTab>("UNREAD");

  const navigate = useNavigate();

  const { children, setSelectedChild } = useParent();

  const { data, isLoading, isError } = useNotifications({ page: 1, limit: 5 });

  const { data: unreadData } = useUnreadNotificationCount();

  const { mutate: markAllAsRead, isPending } = useMarkAllNotificationsAsRead();

  const notifications = data?.notifications ?? [];

  const unreadCount = unreadData?.unreadCount ?? 0;

  const filteredNotifications =
    activeTab === "UNREAD"
      ? notifications.filter((notification) => !notification.isRead)
      : notifications;

  const handleNotificationClick = (notification: Notification) => {
    if (notification.type === "ATTENDANCE" && notification.studentId) {
      const child = children.find(
        (child) => child.id === notification.studentId,
      );

      if (!child) {
        return;
      }

      setSelectedChild(child);
      navigate("/parent/attendance");
    }
  };


  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between border-b p-4">
        <div>
          <h3 className="font-semibold">Notifications</h3>
          <p className="text-xs text-muted-foreground">
            {unreadCount > 0
              ? `${unreadCount} unread notifications`
              : "No unread notifications"}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b p-3">
        <Button
          variant={activeTab === "UNREAD" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("UNREAD")}
        >
          Unread
          <span className="ml-2 rounded-full bg-background/20 px-2 py-0.5 text-xs">
            {unreadCount}
          </span>
        </Button>

        <Button
          variant={activeTab === "ALL" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("ALL")}
        >
          All
        </Button>

        {activeTab === "UNREAD" && unreadCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto"
            disabled={isPending}
            onClick={() => markAllAsRead()}
          >
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <CheckCheck className="mr-2 h-4 w-4" />
            )}
            Mark all as read
          </Button>
        )}
      </div>

      {/* Notification list */}
      <div className="max-h-96 overflow-y-auto">
        {isLoading && (
          <div className="flex justify-center p-8">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        )}

        {isError && (
          <div className="p-6 text-center text-sm text-destructive">
            Failed to load notifications.
          </div>
        )}

        {!isLoading && !isError && filteredNotifications.length === 0 && (
          <div className="flex flex-col items-center gap-2 p-8 text-center">
            <Bell className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm font-medium">
              {activeTab === "UNREAD"
                ? "No unread notifications"
                : "No notifications found"}
            </p>
          </div>
        )}

        {!isLoading &&
          filteredNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onClick={handleNotificationClick}
            />
          ))}
      </div>
    </div>
  );
}
