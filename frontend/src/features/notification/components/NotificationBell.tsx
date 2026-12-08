import { Bell } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/ui/popover";

import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";

import { useUnreadNotificationCount } from "../hooks/useUnreadNotificationCount";
import NotificationDropdown from "./NotificationDropdown";

export default function NotificationBell() {
  const { data } = useUnreadNotificationCount();

  const unreadCount = data?.unreadCount ?? 0;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={`Notifications, ${unreadCount} unread`}
        >
          <Bell className="h-5 w-5" />

          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px]"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-80 p-0 sm:w-96">
        <NotificationDropdown />
      </PopoverContent>
    </Popover>
  );
}