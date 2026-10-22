import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = {
  default: "bg-primary text-text-on-primary hover:bg-primary-hover shadow-shadow-sm",
  destructive: "bg-error text-text-on-primary hover:opacity-90 shadow-shadow-sm",
  outline: "border border-border-light bg-bg-surface text-text-main hover:bg-bg-element",
  secondary: "bg-bg-element text-text-main hover:bg-border-light",
  ghost: "text-text-main hover:bg-bg-element",
  link: "text-primary underline-offset-4 hover:underline",
};

const buttonSizes = {
  default: "h-9 px-4 py-2",
  sm: "h-8 rounded-md px-3 text-xs",
  lg: "h-10 rounded-md px-8",
  icon: "h-9 w-9",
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
        "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-main",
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
