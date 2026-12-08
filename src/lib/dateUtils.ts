const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => BN_DIGITS[Number(digit)] ?? digit);
}

export function getCurrentYear(date: Date = new Date()): number {
  return date.getFullYear();
}

export function getAcademicSession(date: Date = new Date()): {
  startYear: number;
  endYearShort: string;
  en: string;
  bn: string;
} {
  const startYear = date.getFullYear();
  const endYearShort = String(startYear + 1).slice(-2);
  return {
    startYear,
    endYearShort,
    en: `${startYear}-${endYearShort}`,
    bn: `${toBengaliDigits(startYear)}–${toBengaliDigits(endYearShort)}`,
  };
}
