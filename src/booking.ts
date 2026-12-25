export const PACKAGES = [
  { id: 'wash', name: 'Street Wash', base: 60, mins: 60, items: ['Hand wash and dry', 'Wheels and tires', 'Windows outside'] },
  { id: 'inside', name: 'Inside Out', base: 140, mins: 150, items: ['Everything in Street Wash', 'Full vacuum and wipe-down', 'Seats and mats cleaned'] },
  { id: 'show', name: 'Show Day', base: 260, mins: 270, items: ['Everything in Inside Out', 'Clay and machine polish', 'Wax finish and trim'] },
] as const;
export const SIZES = [{ id: 'car', name: 'Car', add: 0 }, { id: 'suv', name: 'SUV or truck', add: 30 }, { id: 'van', name: 'Van or lifted', add: 55 }] as const;
export type PackageId = (typeof PACKAGES)[number]['id'];
export type SizeId = (typeof SIZES)[number]['id'];
export const pkg = (id: PackageId) => PACKAGES.find(p => p.id === id)!;
export const price = (p: PackageId, s: SizeId) => pkg(p).base + SIZES.find(x => x.id === s)!.add;
export const length = (mins: number) => { const h = Math.floor(mins / 60), m = mins % 60; return `${h ? `${h} hr` : ''}${h && m ? ' ' : ''}${m ? `${m} min` : ''}`; };
const DAY_END = 18 * 60, STARTS = [8 * 60, 10 * 60 + 30, 13 * 60, 15 * 60 + 30];
/** Start times that still finish by 6 PM. */
export const slots = (p: PackageId) => STARTS.filter(s => s + pkg(p).mins <= DAY_END);
export const clock = (m: number) => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'AM' : 'PM'}`;
/** The next `n` open days after `from`. Closed Sundays, Christmas Day and New Year's Day. */
export function days(from: Date, n = 6) { const out: Date[] = [], d = new Date(from.getFullYear(), from.getMonth(), from.getDate()); while (out.length < n) { d.setDate(d.getDate() + 1); const off = (d.getMonth() === 11 && d.getDate() === 25) || (d.getMonth() === 0 && d.getDate() === 1); if (d.getDay() !== 0 && !off) out.push(new Date(d)); } return out; }
export function check(f: { name: string; phone: string; place: string }) {
  const e: Partial<Record<keyof typeof f, string>> = {};
  if (f.name.trim().length < 2) e.name = 'Enter your name.';
  if (!/^1?\d{10}$/.test(f.phone.replace(/\D/g, ''))) e.phone = 'Enter a 10-digit phone number.';
  if (f.place.trim().length < 3) e.place = 'Enter your street or ZIP code.';
  return e;
}
