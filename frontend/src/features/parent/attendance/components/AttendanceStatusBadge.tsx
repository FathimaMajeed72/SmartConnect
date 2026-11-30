import { Badge } from "@/shared/ui/badge";

import type { AttendanceStatus } from "../types/parent-attendance.types";

interface AttendanceStatusBadgeProps {
  status: AttendanceStatus;
}

const statusStyles: Record<AttendanceStatus, string> = {
  PRESENT: "bg-green-100 text-green-700",
  ABSENT: "bg-red-100 text-red-700",
  LATE: "bg-yellow-100 text-yellow-700",
  EXCUSED: "bg-blue-100 text-blue-700",
};

const AttendanceStatusBadge = ({
  status,
}: AttendanceStatusBadgeProps) => {
  return <Badge className={statusStyles[status]}>{status}</Badge>;
};

export default AttendanceStatusBadge;