import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const Toast = React.forwardRef(({ className, variant = "default", onClose, children, ...props }, ref) => {
  const variants = {
    default: "border-border-light bg-bg-surface text-text-main",
    destructive: "border-error bg-error text-white",
    success: "border-success bg-success text-white",
  };
  return (
    <div ref={ref} className={cn("pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-4 pr-6 shadow-shadow-md transition-all animate-in slide-in-from-right-full", variants[variant], className)} {...props}>
      <div className="text-sm font-medium">{children}</div>
      {onClose && (
        <button onClick={onClose} className="absolute right-2 top-2 rounded-md p-1 opacity-70 hover:opacity-100">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
});
Toast.displayName = "Toast";
export { Toast };
