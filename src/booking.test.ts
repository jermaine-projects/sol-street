import { expect, it } from 'vitest';
import { check, clock, days, length, price, slots } from './booking';
it('adds the size charge', () => { expect(price('wash', 'car')).toBe(60); expect(price('show', 'van')).toBe(315); });
it('hides start times that would run past 6 PM', () => { expect(slots('wash')).toHaveLength(4); expect(slots('inside')).toContain(930); expect(slots('show')).toEqual([480, 630, 780]); });
it('formats times', () => { expect(clock(480)).toBe('8:00 AM'); expect(clock(780)).toBe('1:00 PM'); expect(clock(720)).toBe('12:00 PM'); expect(length(150)).toBe('2 hr 30 min'); expect(length(60)).toBe('1 hr'); });
it('skips Sundays and crosses the year', () => { const d = days(new Date(2026, 11, 26)); expect(d).toHaveLength(6); expect(d.some(x => x.getDay() === 0)).toBe(false); expect(d[0].getDate()).toBe(28); expect(d.at(-1)!.getFullYear()).toBe(2027); });
it('closes on Christmas and New Year\'s Day', () => { const d = days(new Date(2026, 11, 24), 8).map(x => `${x.getMonth() + 1}/${x.getDate()}`); expect(d).toEqual(['12/26', '12/28', '12/29', '12/30', '12/31', '1/2', '1/4', '1/5']); });
it('checks contact details', () => { expect(check({ name: 'Al', phone: '(951) 555-0142', place: '92543' })).toEqual({}); expect(Object.keys(check({ name: '', phone: '555', place: '' }))).toHaveLength(3); });
