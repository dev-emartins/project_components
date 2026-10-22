import * as React from "react";
import { cn } from "@/lib/utils";

const DropdownContext = React.createContext({ open: false, setOpen: () => {} });

const DropdownMenu = ({ children }) => {
  const [open, setOpen] = React.useState(false);
  return <DropdownContext.Provider value={{ open, setOpen }}>{children}</DropdownContext.Provider>;
};

const DropdownMenuTrigger = React.forwardRef(({ children, asChild, ...props }, ref) => {
  const { open, setOpen } = React.useContext(DropdownContext);
  return React.cloneElement(children, { ref, onClick: () => setOpen(!open), ...props });
});
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

const DropdownMenuContent = React.forwardRef(({ className, children, align = "start", ...props }, ref) => {
  const { open, setOpen } = React.useContext(DropdownContext);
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
    <div ref={(node) => { containerRef.current = node; if (typeof ref === "function") ref(node); else if (ref) ref.current = node; }} className={cn("absolute z-50 mt-1 min-w-32 overflow-hidden rounded-md border border-border-light bg-bg-surface p-1 text-text-main shadow-shadow-md animate-in fade-in zoom-in-95", className)} {...props}>
      {children}
    </div>
  );
});
DropdownMenuContent.displayName = "DropdownMenuContent";

const DropdownMenuItem = React.forwardRef(({ className, inset, onClick, ...props }, ref) => {
  const { setOpen } = React.useContext(DropdownContext);
  return <div ref={ref} onClick={(e) => { onClick?.(e); setOpen(false); }} className={cn("relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-bg-element focus:bg-bg-element", inset && "pl-8", className)} {...props} />;
});
DropdownMenuItem.displayName = "DropdownMenuItem";

const DropdownMenuSeparator = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("-mx-1 my-1 h-px bg-border-light", className)} {...props} />
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";

const DropdownMenuLabel = React.forwardRef(({ className, inset, ...props }, ref) => (
  <div ref={ref} className={cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className)} {...props} />
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";

export { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel };
