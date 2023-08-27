import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function displayCurrentOrPreviousMonth(num) {
  const currentDate = new Date();
  currentDate.setMonth(currentDate.getMonth() - num);
  const month = currentDate.toLocaleString("fr-FR", { month: "long" });

  return month.charAt(0).toUpperCase() + month.slice(1);
}
