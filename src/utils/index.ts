// src/utils/index.ts
import { format } from "date-fns";

/**
 * Format date for display
 */
export const formatDate = (date: string | Date, formatStr: string = "PPP") => {
  if (!date) return "";
  try {
    return format(new Date(date), formatStr);
  } catch (error) {
    return String(date);
  }
};

/**
 * Truncate text with ellipsis
 */
export const truncate = (text: string, length: number) => {
  if (!text) return "";
  return text.length > length ? `${text.substring(0, length)}...` : text;
};

/**
 * Delay execution
 */
export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
