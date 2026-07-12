/** Formata centavos digitados para exibição BRL (ex.: 189000 → "189.000") */
export function formatBRLDigits(digits: string): string {
  if (!digits) return "";
  const numeric = parseInt(digits, 10);
  if (Number.isNaN(numeric)) return "";
  return numeric.toLocaleString("pt-BR");
}

/** Extrai apenas dígitos de um valor formatado */
export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/** Converte string mascarada para número inteiro (reais) ou null */
export function parseBRLToNumber(value: string): number | null {
  const digits = digitsOnly(value);
  if (!digits) return null;
  return parseInt(digits, 10);
}

/** Converte número para string de dígitos para o input */
export function numberToBRLDigits(value: number | null | undefined): string {
  if (value === null || value === undefined) return "";
  return String(value);
}
