import { useState } from "react";

import { useParent } from "../context/use-parent";
import { useParentAttendance } from "../attendance/hooks/use-parent-attendance";

import AttendanceSummary from "../attendance/components/AttendanceSummary";
import AttendanceFilters from "../attendance/components/AttendanceFilters";
import AttendanceHistory from "../attendance/components/AttendanceHistory";
import { Card, CardContent } from "@/shared/ui/card";
import { CalendarDays, GraduationCap, Users } from "lucide-react";

const ParentAttendance = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [page, setPage] = useState(1);

  const limit = 10;

  const { selectedChild } = useParent();

  const { data, isLoading, isError, isFetching } = useParentAttendance({
    studentId: selectedChild?.id ?? "",
    startDate: startDate || undefined,
    endDate: endDate || undefined,
    page,
    limit,
  });

  if (!selectedChild) {
    return <div>Please select a child to view attendance.</div>;
  }

  if (isError) {
    return <div>Unable to load attendance. Please try again.</div>;
  }

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-semibold">Attendance</h1>
          <p className="text-sm text-muted-foreground">
            Monitor your child's attendance and track their progress.
          </p>
        </div>

        {/* Student Information */}
        <Card className="rounded-[20px] shadow-none">
          <CardContent className="flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Student</p>

              <h2 className="text-lg font-semibold">
                {selectedChild.firstName} {selectedChild.lastName}
              </h2>

              <p className="text-sm text-muted-foreground">
                Admission No: {selectedChild.admissionNumber}
              </p>
            </div>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <GraduationCap size={20} />
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Class</p>
                  <p className="text-sm font-medium">
                    {selectedChild.className}
                  </p>
                </div>
              </div>

              {selectedChild.batchName && (
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                    <Users size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Batch</p>
                    <p className="text-sm font-medium">
                      {selectedChild.batchName}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <CalendarDays size={20} />
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Academic Year</p>
                  <p className="text-sm font-medium">
                    {selectedChild.academicYear}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Summary */}
      <AttendanceSummary summary={data?.summary} />

      {/* Date Filters */}
      <AttendanceFilters
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={(date) => {
          setStartDate(date);
          setPage(1);
        }}
        onEndDateChange={(date) => {
          setEndDate(date);
          setPage(1);
        }}
        onClear={() => {
          setStartDate("");
          setEndDate("");
          setPage(1);
        }}
      />

      {/* Attendance History */}
      <AttendanceHistory
        attendance={data?.attendance ?? []}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        totalPages={data?.pagination.totalPages ?? 0}
        totalRecords={data?.pagination.total ?? 0}
        onPageChange={setPage}
      />
    </div>
  );
};

export default ParentAttendance;
