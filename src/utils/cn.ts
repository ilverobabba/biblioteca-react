import type { ClassValue } from "clsx";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

// unisce le classi CSS in modo condizionale (clsx) e risolve i conflitti di Tailwind (twMerge)
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}
