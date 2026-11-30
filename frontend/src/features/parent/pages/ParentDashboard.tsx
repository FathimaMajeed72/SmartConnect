import { Navigate, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  GraduationCap,
  UserRound,
} from "lucide-react";

import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

import { useParent } from "../context/use-parent";

export default function ParentDashboard() {
  const navigate = useNavigate();

  const { selectedChild, isLoading, isError, error } = useParent();

  if (isLoading) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">Loading dashboard...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <p className="text-destructive">
          {error instanceof Error
            ? error.message
            : "Failed to load dashboard."}
        </p>
      </div>
    );
  }

  // Redirect to child selection if no child is selected
  if (!selectedChild) {
    return <Navigate to="/parent" replace />;
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome, Parent!
        </h1>
        <p className="mt-1 text-muted-foreground">
          Here's an overview of your child's academic information.
        </p>
      </div>

      {/* Student Information */}
      <Card className="rounded-[20px] shadow-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <GraduationCap className="h-5 w-5 text-purple-600" />
            Student Information
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full bg-purple-100">
              {selectedChild.profileImage ? (
                <img
                  src={selectedChild.profileImage}
                  alt={`${selectedChild.firstName} ${selectedChild.lastName}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl font-semibold text-purple-600">
                  {selectedChild.firstName.charAt(0)}
                </div>
              )}
            </div>

            <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-sm text-muted-foreground">Student Name</p>
                <p className="mt-1 font-semibold">
                  {selectedChild.firstName} {selectedChild.lastName}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Admission Number
                </p>
                <p className="mt-1 font-semibold">
                  {selectedChild.admissionNumber}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Class</p>
                <p className="mt-1 font-semibold">
                  {selectedChild.className} ({selectedChild.classCode})
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Academic Year</p>
                <p className="mt-1 font-semibold">
                  {selectedChild.academicYear}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Batch</p>
                <p className="mt-1 font-semibold">
                  {selectedChild.batchName ?? "Not assigned"}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Access */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Quick Access</h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Attendance */}
          <Card className="rounded-[20px] shadow-none transition-shadow hover:shadow-md">
            <CardContent className="p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                <CalendarCheck className="h-6 w-6" />
              </div>

              <h3 className="mt-4 font-semibold">Attendance</h3>

              <p className="mt-2 text-sm text-muted-foreground">
                View your child's attendance records and attendance percentage.
              </p>

              <Button
                variant="ghost"
                className="mt-4 px-0 text-purple-600 hover:text-purple-700"
                onClick={() => navigate("/parent/attendance")}
              >
                View Attendance
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          {/* Academic Performance */}
          <Card className="rounded-[20px] shadow-none">
            <CardContent className="p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <GraduationCap className="h-6 w-6" />
              </div>

              <h3 className="mt-4 font-semibold">Academic Performance</h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Track your child's academic progress and examination results.
              </p>

              <p className="mt-4 text-sm font-medium text-muted-foreground">
                Coming soon
              </p>
            </CardContent>
          </Card>

          {/* Parent-Teacher Meetings */}
          <Card className="rounded-[20px] shadow-none">
            <CardContent className="p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <UserRound className="h-6 w-6" />
              </div>

              <h3 className="mt-4 font-semibold">
                Parent-Teacher Meetings
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Stay informed about upcoming meetings and teacher interactions.
              </p>

              <p className="mt-4 text-sm font-medium text-muted-foreground">
                Coming soon
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}