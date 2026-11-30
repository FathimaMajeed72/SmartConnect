import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { CalendarDays, Filter } from "lucide-react";

interface AttendanceFiltersProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onClear: () => void;
}

const AttendanceFilters = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onClear,
}: AttendanceFiltersProps) => {
  const selectedMonth =
    startDate &&
    endDate &&
    startDate.slice(0, 7) === endDate.slice(0, 7) &&
    startDate.endsWith("-01") &&
    Number(endDate.slice(8, 10)) ===
      new Date(
        Number(endDate.slice(0, 4)),
        Number(endDate.slice(5, 7)),
        0,
      ).getDate()
      ? startDate.slice(0, 7)
      : "";

  const handleMonthChange = (month: string) => {
    if (!month) return;

    const [year, monthNumber] = month.split("-").map(Number);
    const lastDay = new Date(year, monthNumber, 0).getDate();

    onStartDateChange(`${month}-01`);
    onEndDateChange(`${month}-${String(lastDay).padStart(2, "0")}`);
  };

  return (
    <Card className="rounded-[20px] shadow-none">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-primary" />
          <CardTitle className="text-base font-semibold">
            Filter Attendance
          </CardTitle>
        </div>

        <p className="text-sm text-muted-foreground">
          Filter attendance records by month or date range.
        </p>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="min-w-45 flex-1 space-y-2">
            <label htmlFor="attendanceMonth" className="text-sm font-medium">
              Select Month
            </label>

            <input
              id="attendanceMonth"
              type="month"
              value={selectedMonth}
              max={new Date().toISOString().slice(0, 7)}
              onChange={(e) => handleMonthChange(e.target.value)}
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            />
          </div>

          <div className="min-w-40 flex-1 space-y-2">
            <label htmlFor="startDate" className="text-sm font-medium">
              From Date
            </label>

            <input
              id="startDate"
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => onStartDateChange(e.target.value)}
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            />
          </div>

          <div className="min-w-40 flex-1 space-y-2">
            <label htmlFor="endDate" className="text-sm font-medium">
              To Date
            </label>

            <input
              id="endDate"
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => onEndDateChange(e.target.value)}
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            />
          </div>

          <Button
            variant="outline"
            onClick={onClear}
            disabled={!startDate && !endDate}
            className="w-full gap-2 xl:w-auto"
          >
            <CalendarDays size={16} />
            Clear Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AttendanceFilters;
