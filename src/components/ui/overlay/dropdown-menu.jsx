import * as React from "react";
import { usePopup } from "@/lib/use-popup";
import { onListKeys } from "@/lib/keyboard";
import { cn } from "@/lib/utils";

const DropdownContext = React.createContext({ open: false, setOpen: () => {} });

const DropdownMenu = ({ children }) => {
  const { open, setOpen, ref } = usePopup();
  return (
    <DropdownContext.Provider value={{ open, setOpen }}>
      <div ref={ref} className="relative inline-block">{children}</div>
    </DropdownContext.Provider>
  );
};

const DropdownMenuTrigger = React.forwardRef(({ children, asChild, ...props }, ref) => {
  const { open, setOpen } = React.useContext(DropdownContext);
  return React.cloneElement(children, { ref, "aria-expanded": open, ...props, onClick: (e) => { children.props.onClick?.(e); setOpen(!open); } });
});
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

const DropdownMenuContent = React.forwardRef(({ className, children, align = "start", ...props }, ref) => {
  const { open } = React.useContext(DropdownContext);
  if (!open) return null;

  return (
    <div ref={ref} role="menu" onKeyDown={(e) => onListKeys(e, "[role=menuitem]")} className={cn({ start: "left-0", center: "left-1/2 -translate-x-1/2", end: "right-0" }[align], "absolute top-full z-50 mt-1 min-w-32 overflow-hidden rounded-control border border-line bg-surface p-1 text-fg shadow-pop animate-pop", className)} {...props}>
      {children}
    </div>
  );
});
DropdownMenuContent.displayName = "DropdownMenuContent";

const DropdownMenuItem = React.forwardRef(({ className, inset, onClick, ...props }, ref) => {
  const { setOpen } = React.useContext(DropdownContext);
  return <div ref={ref} role="menuitem" tabIndex={0} onClick={(e) => { onClick?.(e); setOpen(false); }} className={cn("relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-muted focus:bg-muted", inset && "pl-8", className)} {...props} />;
});
DropdownMenuItem.displayName = "DropdownMenuItem";

const DropdownMenuSeparator = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("-mx-1 my-1 h-px bg-line", className)} {...props} />
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";

const DropdownMenuLabel = React.forwardRef(({ className, inset, ...props }, ref) => (
  <div ref={ref} className={cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className)} {...props} />
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";

export { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel };
