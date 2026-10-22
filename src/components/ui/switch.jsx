import * as React from "react";
import { cn } from "@/lib/utils";

const Switch = React.forwardRef(function Switch(
  { className, checked, defaultChecked, onCheckedChange, disabled, ...props },
  ref
) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked ?? false);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;

  const handleChange = (event) => {
    const next = event.target.checked;
    if (!isControlled) setInternalChecked(next);
    onCheckedChange?.(next);
  };

  return (
    <label
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors",
        "focus-within:outline-none focus-within:ring-2 focus-within:ring-border-focus focus-within:ring-offset-2 focus-within:ring-offset-bg-main",
        isChecked ? "bg-primary" : "bg-border-light",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      <input ref={ref} type="checkbox" role="switch" aria-checked={isChecked} checked={isChecked} onChange={handleChange} disabled={disabled} className="peer sr-only" {...props} />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-shadow-sm transition-transform duration-200 ease-out",
          isChecked ? "translate-x-5.5" : "translate-x-0.5"
        )}
      />
    </label>
  );
});
Switch.displayName = "Switch";
export { Switch };
