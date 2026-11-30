import {
  CalendarCheck,
  ChartColumn,
  Clock,
  UserCheck,
  UserX,
} from "lucide-react";
import type { ParentAttendanceSummary as Summary } from "../types/parent-attendance.types";

import SummaryCard from "@/shared/components/SummaryCard";

interface AttendanceSummaryProps {
  summary?: Summary;
}

const AttendanceSummary = ({ summary }: AttendanceSummaryProps) => {
  const percentage = summary?.attendancePercentage ?? 0;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {/* Attendance Percentage */}
      <SummaryCard
        title="Attendance Percentage"
        value={`${percentage.toFixed(2)}%`}
        description={`${summary?.attendedDays ?? 0} / ${summary?.totalAttendanceDays ?? 0} days attended`}
        icon={<ChartColumn size={26} />}
      >
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label="Attendance percentage"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{
              width: `${Math.min(Math.max(percentage, 0), 100)}%`,
            }}
          />
        </div>
      </SummaryCard>

      {/* Present */}
      <SummaryCard
        title="Present"
        value={summary?.present ?? 0}
        description="Days present"
        icon={<UserCheck size={26} />}
      />

      {/* Absent */}
      <SummaryCard
        title="Absent"
        value={summary?.absent ?? 0}
        description="Days absent"
        icon={<UserX size={26} />}
      />

      {/* Late */}
      <SummaryCard
        title="Late"
        value={summary?.late ?? 0}
        description="Late arrivals"
        icon={<Clock size={26} />}
      />

      {/* Excused */}
      <SummaryCard
        title="Excused"
        value={summary?.excused ?? 0}
        description="Excused absences"
        icon={<CalendarCheck size={26} />}
      />
    </div>
  );
};

export default AttendanceSummary;
