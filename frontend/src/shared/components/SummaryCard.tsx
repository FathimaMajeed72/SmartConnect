import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

interface SummaryCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  children?: ReactNode;
}

const SummaryCard = ({
  title,
  value,
  description,
  icon,
  children,
}: SummaryCardProps) => {
  return (
    <Card className="rounded-[20px] shadow-none">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-2xl font-bold tracking-tight">{value}</p>

            {description && (
              <p className="text-sm text-muted-foreground">
                {description}
              </p>
            )}
          </div>

          {icon && (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
              {icon}
            </div>
          )}
        </div>

        {children}
      </CardContent>
    </Card>
  );
};

export default SummaryCard;