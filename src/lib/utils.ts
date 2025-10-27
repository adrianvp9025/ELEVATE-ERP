import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number, currency: 'COP' | 'USD' = 'COP') {
    const locale = currency === 'COP' ? 'es-CO' : 'en-US';
    return new Intl.NumberFormat(locale, { 
        style: 'currency', 
        currency: currency, 
        minimumFractionDigits: 0 
    }).format(value);
}
