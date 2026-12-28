import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const CommandContext = React.createContext({ search: "", setSearch: () => {} });

const textOf = (node) =>
  React.Children.toArray(node).map((c) => (React.isValidElement(c) ? textOf(c.props.children) : String(c))).join(" ");

const Command = React.forwardRef(({ className, ...props }, ref) => {
  const [search, setSearch] = React.useState("");
  return (
    <CommandContext.Provider value={{ search, setSearch }}>
      <div ref={ref} className={cn("flex h-full w-full flex-col overflow-hidden rounded-control bg-surface text-fg", className)} {...props} />
    </CommandContext.Provider>
  );
});
Command.displayName = "Command";

const CommandInput = React.forwardRef(({ className, ...props }, ref) => {
  const { search, setSearch } = React.useContext(CommandContext);
  return (
    <div className="flex items-center border-b border-line px-3">
      <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
      <input ref={ref} value={search} onChange={(e) => setSearch(e.target.value)} className={cn("flex h-11 w-full rounded-control bg-transparent py-3 text-sm outline-none placeholder:text-fg-subtle disabled:cursor-not-allowed disabled:opacity-50", className)} {...props} />
    </div>
  );
});
CommandInput.displayName = "CommandInput";

const CommandList = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} data-list className={cn("group max-h-75 overflow-y-auto overflow-x-hidden p-1", className)} {...props} />
));
CommandList.displayName = "CommandList";

const CommandEmpty = React.forwardRef((props, ref) => (
  <div ref={ref} className="hidden py-6 text-center text-sm text-fg-muted group-[:not(:has([data-item]))]:block" {...props} />
));
CommandEmpty.displayName = "CommandEmpty";

const CommandGroup = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("overflow-hidden p-1 text-fg [&:not(:has([data-item]))]:hidden", className)} {...props} />
));
CommandGroup.displayName = "CommandGroup";

const CommandItem = React.forwardRef(({ className, children, onSelect, ...props }, ref) => {
  const { search, setSearch } = React.useContext(CommandContext);
  if (search && !textOf(children).toLowerCase().includes(search.toLowerCase())) return null;
  return (
    <div ref={ref} data-item tabIndex={0} onKeyDown={(e) => e.key === "Enter" && e.currentTarget.click()} onClick={() => { onSelect?.(); setSearch(""); }} className={cn("relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-muted data-disabled:pointer-events-none data-disabled:opacity-50", className)} {...props}>
      {children}
    </div>
  );
});
CommandItem.displayName = "CommandItem";

export { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem };
