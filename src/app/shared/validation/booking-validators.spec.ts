import { FormControl } from '@angular/forms';
import { INDIAN_PHONE_PATTERN, localDateString, notPastDate, sanitizeGuestName } from './booking-validators';

describe('booking validators', () => {
  it('accepts today and rejects earlier or malformed dates', () => {
    expect(notPastDate(new FormControl(localDateString(), { nonNullable: true }))).toBeNull();
    expect(notPastDate(new FormControl('2000-01-01', { nonNullable: true }))).toEqual({ pastDate: true });
    expect(notPastDate(new FormControl('2026-02-31', { nonNullable: true }))).toEqual({ invalidDate: true });
  });

  it('accepts Indian mobile formats and sanitizes guest names', () => {
    expect(INDIAN_PHONE_PATTERN.test('9876543210')).toBe(true);
    expect(INDIAN_PHONE_PATTERN.test('+91 9876543210')).toBe(true);
    expect(INDIAN_PHONE_PATTERN.test('1234567890')).toBe(false);
    expect(sanitizeGuestName('Aarav<script>alert(1)</script>')).toBe('Aaravscriptalertscript');
  });
});
