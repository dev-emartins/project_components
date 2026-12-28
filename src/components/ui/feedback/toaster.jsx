import * as React from "react";
import { Toast } from "./toast";

const ToastContext = React.createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = React.useState([]);

  const region = React.useRef(null);
  React.useEffect(() => {
    const el = region.current;
    if (!el?.showPopover) return;
    if (el.matches(":popover-open")) el.hidePopover();
    if (toasts.length) el.showPopover();
  }, [toasts]);

  const toast = React.useCallback(({ title, description, variant = "default", duration = 3000 }) => {
    const id = crypto.randomUUID?.() ?? String(Math.random());
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div ref={region} popover="manual" aria-live="polite" className="fixed inset-auto bottom-0 right-0 m-0 w-full flex-col border-0 bg-transparent p-4 open:flex md:max-w-105">
        {toasts.map((t) => (
          <Toast key={t.id} variant={t.variant} onClose={() => removeToast(t.id)} className="mb-2">
            <div className="flex flex-col gap-1">
              {t.title && <span className="font-semibold">{t.title}</span>}
              {t.description && <span className="text-sm opacity-90">{t.description}</span>}
            </div>
          </Toast>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) throw new Error("useToast deve ser usado dentro de um ToastProvider");
  return context;
};
