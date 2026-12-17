import { AbstractControl, ValidationErrors } from '@angular/forms';

export function validDateRange(control: AbstractControl): ValidationErrors | null {
  const checkIn = control.get('checkInDate')?.value;
  const checkOut = control.get('checkOutDate')?.value;
  return typeof checkIn === 'string' && typeof checkOut === 'string' && checkOut > checkIn
    ? null
    : { invalidDateRange: true };
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  const [startYear, startMonth, startDay] = checkIn.split('-').map(Number);
  const [endYear, endMonth, endDay] = checkOut.split('-').map(Number);
  const start = Date.UTC(startYear, startMonth - 1, startDay);
  const end = Date.UTC(endYear, endMonth - 1, endDay);
  return Math.max(0, Math.round((end - start) / 86_400_000));
}
