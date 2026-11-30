import { useNavigate } from "react-router-dom";
import { ArrowRight, GraduationCap, Users } from "lucide-react";

import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
} from "@/shared/ui/card";

import { useParent } from "../context/use-parent";
import { getErrorMessage } from "@/core/utils/getErrorMessage";

export default function ParentChildSelection() {
  const navigate = useNavigate();

  const {
    children,
    setSelectedChild,
    isLoading,
    isError,
    error,
  } = useParent();

  const handleChildSelect = (child: (typeof children)[number]) => {
    setSelectedChild(child);
    navigate("/parent/dashboard");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">
          Loading your children's information...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-destructive">
          {getErrorMessage(error)}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
              <GraduationCap className="h-5 w-5" />
            </div>

            <span className="text-xl font-bold tracking-tight">
              SmartConnect
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
            <Users className="h-7 w-7" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Welcome to SmartConnect
          </h1>

          <p className="mt-3 text-muted-foreground">
            Select your child to access their academic information,
            attendance records, and school updates.
          </p>
        </div>

        {!children?.length ? (
          <Card className="mx-auto max-w-lg rounded-[20px] shadow-none">
            <CardContent className="flex flex-col items-center p-10 text-center">
              <Users className="mb-4 h-10 w-10 text-muted-foreground" />

              <h2 className="text-lg font-semibold">
                No Children Linked
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                No children are currently linked to your account.
                Please contact the school administrator.
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <h2 className="mb-6 text-lg font-semibold">
              Select Your Child
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {children.map((child) => (
                <Card
                  key={child.id}
                  className="group overflow-hidden rounded-[20px] border bg-background shadow-none transition-all hover:-translate-y-1 hover:border-purple-300 hover:shadow-md"
                >
                  <CardContent className="p-6">
                    {/* Student Information */}
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-purple-100">
                        {child.profileImage ? (
                          <img
                            src={child.profileImage}
                            alt={`${child.firstName} ${child.lastName}`}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xl font-semibold text-purple-600">
                            {child.firstName.charAt(0)}
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-semibold">
                          {child.firstName} {child.lastName}
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">
                          Admission No: {child.admissionNumber}
                        </p>
                      </div>
                    </div>

                    {/* Academic Information */}
                    <div className="my-6 space-y-3 border-t pt-5">
                      <div className="flex justify-between gap-3 text-sm">
                        <span className="text-muted-foreground">
                          Class
                        </span>

                        <span className="text-right font-medium">
                          {child.className} ({child.classCode})
                        </span>
                      </div>

                      <div className="flex justify-between gap-3 text-sm">
                        <span className="text-muted-foreground">
                          Academic Year
                        </span>

                        <span className="font-medium">
                          {child.academicYear}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3 text-sm">
                        <span className="text-muted-foreground">
                          Batch
                        </span>

                        <span className="font-medium">
                          {child.batchName ?? "Not assigned"}
                        </span>
                      </div>
                    </div>

                    {/* Select Button */}
                    <Button
                      className="w-full bg-purple-600 hover:bg-purple-700"
                      onClick={() => handleChildSelect(child)}
                    >
                      View Dashboard
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}