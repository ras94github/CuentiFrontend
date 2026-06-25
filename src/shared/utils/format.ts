// Utilidades de formato compartidas.

const CURRENCY_SYMBOLS: Record<string, string> = {
  EUR: '€',
  USD: '$',
  GBP: '£',
}

/** Devuelve "2.847,50" (es-ES) para separar entero/decimal en la UI. */
export function fmtAmount(amount: number): string {
  return amount.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

/** Símbolo de divisa a partir del código ISO ("EUR" → "€"); si no se conoce, devuelve el código. */
export function currencySymbol(currency?: string): string {
  if (!currency) return '€'
  return CURRENCY_SYMBOLS[currency] ?? currency
}

/** Fecha corta "15 jun" a partir de "YYYY-MM-DD". */
export function fmtShortDate(d: string): string {
  return new Date(d + 'T00:00:00').toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
}

/** Fecha larga "lunes, 15 de junio" a partir de "YYYY-MM-DD". */
export function fmtLongDate(d: string): string {
  return new Date(d + 'T00:00:00').toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}
