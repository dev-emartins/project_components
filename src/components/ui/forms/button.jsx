import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = {
  default: "bg-primary text-on-primary hover:bg-primary-hover shadow-button",
  destructive: "bg-danger text-on-danger hover:opacity-90 shadow-button",
  outline: "border border-line bg-surface text-fg hover:bg-muted",
  secondary: "bg-muted text-fg hover:bg-line",
  ghost: "text-fg hover:bg-muted",
  link: "text-primary underline-offset-4 hover:underline",
};

const buttonSizes = {
  default: "h-10 px-5",
  sm: "h-8 rounded-control px-3 text-xs",
  lg: "h-12 px-8 text-base",
  icon: "size-10",
};

const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
    <path d="M4 12a8 8 0 0 1 8-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="opacity-75" />
  </svg>
);

const Button = React.forwardRef(function Button(
  {
    className,
    variant = "default",
    size = "default",
    isLoading = false,
    iconLeft,
    iconRight,
    disabled,
    children,
    type = "button",
    ...props
  },
  ref
) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-control text-sm font-semibold transition active:translate-y-px",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        buttonVariants[variant],
        buttonSizes[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <><Spinner />{children}</>
      ) : (
        <>
          {iconLeft && <span className="inline-flex shrink-0 items-center [&>svg]:h-4 [&>svg]:w-4">{iconLeft}</span>}
          {children}
          {iconRight && <span className="inline-flex shrink-0 items-center [&>svg]:h-4 [&>svg]:w-4">{iconRight}</span>}
        </>
      )}
    </button>
  );
});

Button.displayName = "Button";
export { Button, buttonVariants };
