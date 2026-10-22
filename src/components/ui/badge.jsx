import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = {
  default: "border-transparent bg-primary text-text-on-primary hover:bg-primary-hover",
  secondary: "border-transparent bg-bg-element text-text-main hover:bg-border-light",
  destructive: "border-transparent bg-error text-text-on-primary hover:opacity-90",
  outline: "text-text-main border-border-light",
  success: "border-transparent bg-success text-white hover:opacity-90",
};

const Badge = React.forwardRef(function Badge(
  { className, variant = "default", ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-border-focus focus:ring-offset-2",
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
});
Badge.displayName = "Badge";
export { Badge, badgeVariants };
