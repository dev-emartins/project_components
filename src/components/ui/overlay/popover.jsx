import * as React from "react";
import { usePopup } from "@/lib/use-popup";
import { cn } from "@/lib/utils";

const PopoverContext = React.createContext({ open: false, setOpen: () => {} });

const Popover = ({ children }) => {
  const { open, setOpen, ref } = usePopup();
  return (
    <PopoverContext.Provider value={{ open, setOpen }}>
      <div ref={ref} className="relative inline-block">{children}</div>
    </PopoverContext.Provider>
  );
};

const PopoverTrigger = React.forwardRef(({ children, asChild, ...props }, ref) => {
  const { open, setOpen } = React.useContext(PopoverContext);
  return React.cloneElement(children, { ref, "aria-expanded": open, ...props, onClick: (e) => { children.props.onClick?.(e); setOpen(!open); } });
});
PopoverTrigger.displayName = "PopoverTrigger";

const PopoverContent = React.forwardRef(({ className, children, align = "center", ...props }, ref) => {
  const { open } = React.useContext(PopoverContext);
  if (!open) return null;

  return (
    <div ref={ref} className={cn({ start: "left-0", center: "left-1/2 -translate-x-1/2", end: "right-0" }[align], "absolute top-full z-50 mt-2 w-72 rounded-control border border-line bg-surface p-4 text-fg shadow-pop outline-none animate-pop", className)} {...props}>
      {children}
    </div>
  );
});
PopoverContent.displayName = "PopoverContent";
export { Popover, PopoverTrigger, PopoverContent };
