import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const createPageUrl = (pageName) => {
  if (!pageName) return '/';
  return `/${pageName.toLowerCase().replace(/\s+/g, '')}`;
};