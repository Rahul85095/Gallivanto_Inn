import { AbstractControl, ValidationErrors } from '@angular/forms';

export const INDIAN_PHONE_PATTERN = /^(\+91[\-\s]?)?[6-9]\d{9}$/;

export function localDateString(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function notPastDate(control: AbstractControl<string>): ValidationErrors | null {
  const value = control.value;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return { invalidDate: true };
  }

  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return { invalidDate: true };
  }

  return value >= localDateString() ? null : { pastDate: true };
}

export function sanitizeGuestName(value: string): string {
  return value.replace(/[^A-Za-z .'-]/g, '').replace(/\s{2,}/g, ' ').slice(0, 60);
}
