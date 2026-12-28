import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: { theme: { radius: ["control", "card"], shadow: ["card", "pop", "button"] } },
});

export const cn = (...inputs) => twMerge(clsx(inputs));
