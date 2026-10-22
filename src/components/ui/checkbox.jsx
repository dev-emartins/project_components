import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const Checkbox = React.forwardRef(({ className, checked, defaultChecked, onCheckedChange, disabled, ...props }, ref) => {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked ?? false);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;

  const handleChange = (e) => {
    const next = e.target.checked;
    if (!isControlled) setInternalChecked(next);
    onCheckedChange?.(next);
  };

  return (
    <label className={cn("relative inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-border-light bg-bg-surface transition-colors focus-within:ring-2 focus-within:ring-border-focus focus-within:ring-offset-1", isChecked && "bg-primary border-primary text-text-on-primary", disabled && "cursor-not-allowed opacity-50", className)}>
      <input type="checkbox" ref={ref} checked={isChecked} onChange={handleChange} disabled={disabled} className="peer sr-only" {...props} />
      <Check className={cn("h-3 w-3 transition-opacity", isChecked ? "opacity-100" : "opacity-0")} strokeWidth={3} />
    </label>
  );
});
Checkbox.displayName = "Checkbox";
export { Checkbox };
