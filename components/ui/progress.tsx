import * as React from "react";

import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(({ className, value, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("relative h-2.5 w-full overflow-hidden rounded-full bg-primary/10", className)}
    {...props}
  >
    <div
      className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700 ease-out"
      style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
    />
  </div>
));
Progress.displayName = "Progress";

export { Progress };
