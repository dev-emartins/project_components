import * as React from "react";
import { onListKeys } from "@/lib/keyboard";
import { cn } from "@/lib/utils";

const TabsContext = React.createContext({ value: "", onChange: () => {} });

const Tabs = ({ defaultValue, value, onValueChange, children, className, ...props }) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue || "");
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const onChange = React.useCallback((val) => {
    if (!isControlled) setInternalValue(val);
    onValueChange?.(val);
  }, [isControlled, onValueChange]);

  return (
    <TabsContext.Provider value={{ value: currentValue, onChange }}>
      <div className={cn("flex flex-col gap-2", className)} {...props}>{children}</div>
    </TabsContext.Provider>
  );
};

const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} role="tablist" onKeyDown={(e) => onListKeys(e, "[role=tab]")} className={cn("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-fg-muted", className)} {...props} />
));
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef(({ className, value, ...props }, ref) => {
  const ctx = React.useContext(TabsContext);
  const isActive = ctx.value === value;
  return (
    <button ref={ref} type="button" role="tab" aria-selected={isActive} onClick={() => ctx.onChange(value)} className={cn("inline-flex items-center justify-center whitespace-nowrap rounded-control px-3 py-1 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus disabled:pointer-events-none disabled:opacity-50", isActive ? "bg-primary text-on-primary shadow-card" : "hover:text-fg", className)} {...props} />
  );
});
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef(({ className, value, ...props }, ref) => {
  const ctx = React.useContext(TabsContext);
  if (ctx.value !== value) return null;
  return <div ref={ref} role="tabpanel" className={cn("mt-2 focus-visible:outline-none", className)} {...props} />;
});
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
