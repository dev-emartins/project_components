import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef(function Input(
  { className, type = "text", iconLeft, iconRight, disabled, ...props },
  ref
) {
  const [showPassword, setShowPassword] = React.useState(false);
  const isPassword = type === "password";
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;
  const hasRightAdornment = isPassword || Boolean(iconRight);

  return (
    <div className="relative w-full">
      {iconLeft && (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted [&>svg]:h-4 [&>svg]:w-4">
          {iconLeft}
        </span>
      )}
      <input
        ref={ref}
        type={resolvedType}
        disabled={disabled}
        className={cn(
          "flex h-10 w-full rounded-control border border-line bg-surface px-3 py-1 text-sm text-fg transition-colors",
          "placeholder:text-fg-subtle",
          "focus-visible:border-border-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-1 focus-visible:ring-offset-background",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:border-danger",
          iconLeft && "pl-10",
          hasRightAdornment && "pr-10",
          className
        )}
        {...props}
      />
      {isPassword ? (
        <button
          type="button"
          onClick={() => setShowPassword((s) => !s)}
          disabled={disabled}
          aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-fg-muted transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus disabled:cursor-not-allowed disabled:opacity-50"
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      ) : (
        iconRight && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-fg-muted [&>svg]:h-4 [&>svg]:w-4">
            {iconRight}
          </span>
        )
      )}
    </div>
  );
});
Input.displayName = "Input";
export { Input };
