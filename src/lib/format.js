// Türetilmiş / biçimleme yardımcıları (opsiyonel — Doc 02 §5).
import { measurements } from '../data/mockData';

const TR_MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

const TR_DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

/**
 * ISO tarih ("2025-01-01") → "1 Ocak 2025" veya withWeekday ile "1 Ocak 2025 — Çarşamba".
 */
export function formatDateTR(isoDate, withWeekday = false, withYear = true) {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const dd = String(day).padStart(2, '0');
  const base = withYear
    ? `${dd} ${TR_MONTHS[month - 1]} ${year}`
    : `${dd} ${TR_MONTHS[month - 1]}`;
  return withWeekday ? `${base} — ${TR_DAYS[date.getDay()]}` : base;
}

/**
 * En yeni ölçüm (tarihe göre). Ana Sayfa kilo kartı için.
 */
export const latestMeasurement = [...measurements].sort(
  (a, b) => new Date(b.date) - new Date(a.date),
)[0];

/**
 * Program ilerleme yüzdesi → completedDays / totalDays * 100.
 */
export function progressPercent(program) {
  if (!program || !program.totalDays) return 0;
  return Math.round((program.completedDays / program.totalDays) * 100);
}

/**
 * Dakika → "1 saat 45 dakika" (105 gibi).
 */
export function durationLabel(min) {
  if (min == null) return '';
  const hours = Math.floor(min / 60);
  const minutes = min % 60;
  const parts = [];
  if (hours > 0) parts.push(`${hours} saat`);
  if (minutes > 0) parts.push(`${minutes} dakika`);
  return parts.join(' ') || '0 dakika';
}
