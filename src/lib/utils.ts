import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// cn = "class names". It joins class names together
// and removes conflicts (like two different background colors).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}