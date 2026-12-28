import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const DialogContext = React.createContext(null);

const Dialog = ({ children, open: controlled, onOpenChange }) => {
  const [internal, setInternal] = React.useState(false);
  const titleId = React.useId();
  const open = controlled ?? internal;
  const setOpen = (next) => {
    if (controlled === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  return <DialogContext.Provider value={{ open, setOpen, titleId }}>{children}</DialogContext.Provider>;
};

const DialogTrigger = React.forwardRef(({ children, asChild, ...props }, ref) => {
  const { setOpen } = React.useContext(DialogContext);
  return React.cloneElement(children, { ref, ...props, onClick: (e) => { children.props.onClick?.(e); setOpen(true); } });
});

/* <dialog> nativo: prende o foco, fecha com Escape e fica acima de tudo. */
const DialogContent = React.forwardRef(({ className, children, ...props }, ref) => {
  const { open, setOpen, titleId } = React.useContext(DialogContext);
  const node = React.useRef(null);
  React.useImperativeHandle(ref, () => node.current);
  React.useEffect(() => {
    if (open && !node.current.open) node.current.showModal();
  }, [open]);
  if (!open) return null;
  return (
    <dialog
      ref={node}
      aria-labelledby={titleId}
      onCancel={(e) => { e.preventDefault(); setOpen(false); }}
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      className="m-auto w-[calc(100%-2rem)] max-w-lg animate-pop rounded-card border border-line bg-surface p-0 text-fg shadow-pop backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className={cn("relative grid gap-4 p-6", className)} {...props}>
        {children}
        <button type="button" onClick={() => setOpen(false)} aria-label="Fechar" className="absolute right-4 top-4 rounded-control p-1 text-fg-muted hover:bg-muted">
          <X className="size-4" />
        </button>
      </div>
    </dialog>
  );
});

const DialogHeader = ({ className, ...props }) => <div className={cn("flex flex-col gap-2 pr-8", className)} {...props} />;
const DialogFooter = ({ className, ...props }) => <div className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
const DialogTitle = React.forwardRef(({ className, ...props }, ref) => {
  const { titleId } = React.useContext(DialogContext);
  return <h2 ref={ref} id={titleId} className={cn("font-display text-xl font-bold", className)} {...props} />;
});
const DialogDescription = React.forwardRef(({ className, ...props }, ref) => <p ref={ref} className={cn("text-sm text-fg-muted", className)} {...props} />);

export { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription };
