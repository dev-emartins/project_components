import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea className={cn("flex min-h-15 w-full rounded-md border border-border-light bg-bg-surface px-3 py-2 text-sm text-text-main placeholder:text-text-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50", className)} ref={ref} {...props} />
  );
});
Textarea.displayName = "Textarea";
export { Textarea };
