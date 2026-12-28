import * as React from "react";
import { onListKeys } from "@/lib/keyboard";
import { cn } from "@/lib/utils";

const SelectContext = React.createContext(null);
const useSelectContext = () => {
  const ctx = React.useContext(SelectContext);
  if (!ctx) throw new Error("Componentes do <Select> devem ser usados dentro de <Select>.");
  return ctx;
};

const Select = ({ children, value, defaultValue, onValueChange, disabled = false, placeholder = "Selecione...", className, ...props }) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef(null);
  const itemsRef = React.useRef(new Map());
  const [, forceUpdate] = React.useReducer((x) => x + 1, 0);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const registerItem = React.useCallback((itemValue, label) => {
    itemsRef.current.set(itemValue, label);
    forceUpdate();
    return () => { itemsRef.current.delete(itemValue); forceUpdate(); };
  }, []);

  const setValue = React.useCallback((next) => {
    if (!isControlled) setInternalValue(next);
    onValueChange?.(next);
    setOpen(false);
  }, [isControlled, onValueChange]);

  React.useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) setOpen(false);
    };
    const handleKey = (event) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const currentLabel = currentValue !== undefined && currentValue !== null ? itemsRef.current.get(currentValue) : undefined;

  return (
    <SelectContext.Provider value={{ open, setOpen, value: currentValue, setValue, disabled, placeholder, registerItem, currentLabel }}>
      <div ref={containerRef} className={cn("relative inline-block w-full", className)} {...props}>{children}</div>
    </SelectContext.Provider>
  );
};

const SelectTrigger = React.forwardRef(function SelectTrigger({ className, children, ...props }, ref) {
  const ctx = useSelectContext();
  const display = children !== undefined && children !== null && children !== "" ? children : ctx.currentLabel !== undefined ? ctx.currentLabel : ctx.placeholder;
  return (
    <button ref={ref} type="button" disabled={ctx.disabled} onClick={() => ctx.setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={ctx.open} data-state={ctx.open ? "open" : "closed"} className={cn("flex h-10 w-full items-center justify-between gap-2 rounded-control border border-line bg-surface px-3 py-1 text-sm text-fg transition-colors", "focus-visible:border-border-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-1 focus-visible:ring-offset-background", "disabled:cursor-not-allowed disabled:opacity-50", className)} {...props}>
      <span className={cn("truncate text-left", !ctx.currentLabel && children === undefined && "text-fg-subtle")}>{display}</span>
      <svg className={cn("h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200", ctx.open && "rotate-180")} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
});

const SelectContent = React.forwardRef(function SelectContent({ className, children, ...props }, ref) {
  const ctx = useSelectContext();
  return (
    <div ref={ref} role="listbox" onKeyDown={(e) => onListKeys(e, "[role=option]")} data-state={ctx.open ? "open" : "closed"} className={cn("absolute left-0 right-0 z-50 mt-1 max-h-60 overflow-auto rounded-control border border-line bg-surface p-1 shadow-pop", !ctx.open && "hidden", className)} {...props}>{children}</div>
  );
});

const SelectItem = React.forwardRef(function SelectItem({ className, value, children, ...props }, ref) {
  const ctx = useSelectContext();
  React.useEffect(() => {
    if (value === undefined) return undefined;
    return ctx.registerItem(value, children);
  }, [value]);
  const isSelected = ctx.value === value;
  return (
    <div ref={ref} role="option" aria-selected={isSelected} tabIndex={0} onClick={() => { if (ctx.disabled) return; ctx.setValue(value); }} className={cn("relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-fg outline-none transition-colors", "hover:bg-muted", isSelected && "bg-primary-soft font-medium text-primary hover:bg-primary-soft", ctx.disabled && "pointer-events-none opacity-50", className)} {...props}>
      <span className="flex-1 truncate">{children}</span>
      {isSelected && (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
});

Select.displayName = "Select";
SelectTrigger.displayName = "SelectTrigger";
SelectContent.displayName = "SelectContent";
SelectItem.displayName = "SelectItem";
export { Select, SelectTrigger, SelectContent, SelectItem };
