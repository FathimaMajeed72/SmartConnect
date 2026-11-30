import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";

import DataTable, { type DataTableColumn } from "@/shared/components/DataTable";

import Pagination from "@/shared/components/Pagination";
import AttendanceStatusBadge from "./AttendanceStatusBadge";

import type { ParentAttendanceRecord } from "../types/parent-attendance.types";
import { ClipboardList } from "lucide-react";

interface AttendanceHistoryProps {
  attendance: ParentAttendanceRecord[];
  isLoading: boolean;
  isFetching: boolean;
  page: number;
  totalPages: number;
  totalRecords: number;
  onPageChange: (page: number) => void;
}

const AttendanceHistory = ({
  attendance,
  isLoading,
  isFetching,
  page,
  totalPages,
  totalRecords,
  onPageChange,
}: AttendanceHistoryProps) => {
  const columns: DataTableColumn<ParentAttendanceRecord>[] = [
    {
      header: "Date",
      cell: (record) =>
        new Date(record.date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
    },
    {
      header: "Status",
      cell: (record) => <AttendanceStatusBadge status={record.status} />,
    },
    {
      header: "Remarks",
      cell: (record) => (
        <span className="text-sm text-muted-foreground">
          {record.remarks || "-"}
        </span>
      ),
    },
  ];

  return (
    <Card className="rounded-[20px] shadow-none">
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-primary" />

          <CardTitle className="text-base font-semibold">
            Attendance History
          </CardTitle>
        </div>

        <p className="text-sm text-muted-foreground">
          View your child's daily attendance records.
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        <DataTable
          columns={columns}
          data={attendance}
          isLoading={isLoading}
          loadingMessage="Loading attendance records..."
          emptyMessage="No attendance records found."
          getRowKey={(record) => record.id}
        />

        <div className="border-t pt-4">
          <Pagination
            page={page}
            totalPages={totalPages}
            totalRecords={totalRecords}
            currentRecords={attendance.length}
            isLoading={isFetching}
            onPageChange={onPageChange}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default AttendanceHistory;
