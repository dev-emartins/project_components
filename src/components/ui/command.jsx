import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const CommandContext = React.createContext({ search: "", setSearch: () => {} });

const Command = React.forwardRef(({ className, ...props }, ref) => {
  const [search, setSearch] = React.useState("");
  return (
    <CommandContext.Provider value={{ search, setSearch }}>
      <div ref={ref} className={cn("flex h-full w-full flex-col overflow-hidden rounded-md bg-bg-surface text-text-main", className)} {...props} />
    </CommandContext.Provider>
  );
});
Command.displayName = "Command";

const CommandInput = React.forwardRef(({ className, ...props }, ref) => {
  const { search, setSearch } = React.useContext(CommandContext);
  return (
    <div className="flex items-center border-b border-border-light px-3">
      <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
      <input ref={ref} value={search} onChange={(e) => setSearch(e.target.value)} className={cn("flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-text-disabled disabled:cursor-not-allowed disabled:opacity-50", className)} {...props} />
    </div>
  );
});
CommandInput.displayName = "CommandInput";

const CommandList = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("max-h-75 overflow-y-auto overflow-x-hidden p-1", className)} {...props} />
));
CommandList.displayName = "CommandList";

const CommandEmpty = React.forwardRef((props, ref) => (
  <div ref={ref} className="py-6 text-center text-sm text-text-muted" {...props} />
));
CommandEmpty.displayName = "CommandEmpty";

const CommandGroup = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("overflow-hidden p-1 text-text-main", className)} {...props} />
));
CommandGroup.displayName = "CommandGroup";

const CommandItem = React.forwardRef(({ className, children, onSelect, ...props }, ref) => {
  const { search, setSearch } = React.useContext(CommandContext);
  if (search && !String(children).toLowerCase().includes(search.toLowerCase())) return null;
  return (
    <div ref={ref} onClick={() => { onSelect?.(); setSearch(""); }} className={cn("relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-bg-element data-disabled:pointer-events-none data-disabled:opacity-50", className)} {...props}>
      {children}
    </div>
  );
});
CommandItem.displayName = "CommandItem";

export { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem };
