import * as React from "react";
import { cn } from "@/lib/utils";

const PopoverContext = React.createContext({ open: false, setOpen: () => {} });

const Popover = ({ children }) => {
  const [open, setOpen] = React.useState(false);
  return <PopoverContext.Provider value={{ open, setOpen }}>{children}</PopoverContext.Provider>;
};

const PopoverTrigger = React.forwardRef(({ children, asChild, ...props }, ref) => {
  const { open, setOpen } = React.useContext(PopoverContext);
  return React.cloneElement(children, { ref, onClick: () => setOpen(!open), ...props });
});
PopoverTrigger.displayName = "PopoverTrigger";

const PopoverContent = React.forwardRef(({ className, children, align = "center", ...props }, ref) => {
  const { open, setOpen } = React.useContext(PopoverContext);
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    const handleOutsideClick = (e) => {
      if (open && containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div ref={(node) => { containerRef.current = node; if (typeof ref === "function") ref(node); else if (ref) ref.current = node; }} className={cn("absolute z-50 mt-2 w-72 rounded-md border border-border-light bg-bg-surface p-4 text-text-main shadow-shadow-md outline-none animate-in fade-in zoom-in-95", className)} {...props}>
      {children}
    </div>
  );
});
PopoverContent.displayName = "PopoverContent";
export { Popover, PopoverTrigger, PopoverContent };
