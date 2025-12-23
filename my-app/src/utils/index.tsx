// File: src/utils/index.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
// Hàm cn (classname) giúp viết class gọn gàng hơn
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}