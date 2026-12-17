import { Injectable, computed, signal } from '@angular/core';
import {
  BookingDraft,
  BookingRequest,
  MealPlanId,
  PaymentMethod,
  PaymentStatus,
  PropertyId
} from '../../models/booking.models';

@Injectable({ providedIn: 'root' })
export class BookingStateService {
  private readonly modalVisible = signal(false);
  private readonly draftState = signal<Required<BookingDraft>>({
    stayType: 'hourly',
    propertyId: 'badli',
    packageId: '3-hours',
    date: this.today(),
    time: '12:00 PM'
  });
  private readonly requestState = signal<BookingRequest | null>(null);
  private readonly roomCountState = signal(1);
  private readonly mealPlanState = signal<MealPlanId>('room-only');
  private readonly promoCodeState = signal('');
  private readonly promoAppliedState = signal(false);
  private readonly paymentMethodState = signal<PaymentMethod>('pay-at-property');
  private readonly paymentStatusState = signal<PaymentStatus>('not-started');
  private lastSubmissionAt = 0;

  readonly isModalOpen = this.modalVisible.asReadonly();
  readonly draft = this.draftState.asReadonly();
  readonly request = this.requestState.asReadonly();
  readonly hasRequest = computed(() => this.requestState() !== null);
  readonly roomCount = this.roomCountState.asReadonly();
  readonly mealPlanId = this.mealPlanState.asReadonly();
  readonly promoCode = this.promoCodeState.asReadonly();
  readonly promoApplied = this.promoAppliedState.asReadonly();
  readonly paymentMethod = this.paymentMethodState.asReadonly();
  readonly paymentStatus = this.paymentStatusState.asReadonly();

  openBooking(draft: BookingDraft = {}): void {
    this.requestState.set(null);
    this.draftState.update((current) => {
      const stayType = draft.stayType ?? current.stayType;
      const validPackages = stayType === 'hourly'
        ? ['3-hours', '6-hours', '12-hours']
        : ['deluxe', 'executive'];
      const packageId = draft.packageId ??
        (validPackages.includes(current.packageId) ? current.packageId : validPackages[0]);
      return {
        ...current,
        ...draft,
        stayType,
        packageId,
        date: draft.date ?? current.date
      };
    });
    this.modalVisible.set(true);
  }

  closeBooking(): void {
    this.modalVisible.set(false);
  }

  submitBooking(request: BookingRequest, honeypot: string): boolean {
    const now = Date.now();
    if (honeypot.trim() || now - this.lastSubmissionAt < 4000) {
      return false;
    }

    this.lastSubmissionAt = now;
    this.requestState.set({
      ...request,
      checkoutDate: request.stayType === 'overnight'
        ? request.checkoutDate ?? nextDay(request.date)
        : undefined
    });
    this.roomCountState.set(1);
    this.mealPlanState.set('room-only');
    this.promoCodeState.set('');
    this.promoAppliedState.set(false);
    this.paymentMethodState.set('pay-at-property');
    this.paymentStatusState.set('not-started');
    return true;
  }

  updateStayDates(date: string, checkoutDate: string): void {
    this.requestState.update((request) => request ? {
      ...request,
      date,
      checkoutDate: request.stayType === 'overnight' ? checkoutDate : undefined
    } : null);
    this.paymentStatusState.set('not-started');
  }

  updateCheckInTime(time: string): void {
    this.requestState.update((request) => request ? { ...request, time } : null);
    this.paymentStatusState.set('not-started');
  }

  selectProperty(propertyId: PropertyId): void {
    this.requestState.update((request) => request ? { ...request, propertyId } : null);
    this.paymentStatusState.set('not-started');
  }

  setStayType(stayType: 'hourly' | 'overnight'): void {
    this.requestState.update((request) => request ? {
      ...request,
      stayType,
      packageId: stayType === 'hourly' ? '3-hours' : 'deluxe',
      checkoutDate: stayType === 'overnight'
        ? request.checkoutDate ?? nextDay(request.date)
        : undefined
    } : null);
    this.mealPlanState.set('room-only');
    this.paymentStatusState.set('not-started');
  }

  selectPackage(packageId: string): void {
    this.requestState.update((request) => request ? { ...request, packageId } : null);
    this.paymentStatusState.set('not-started');
  }

  setRoomCount(count: number): void {
    this.roomCountState.set(Math.max(1, Math.min(4, Math.floor(count))));
    this.paymentStatusState.set('not-started');
  }

  setMealPlan(mealPlanId: MealPlanId): void {
    this.mealPlanState.set(mealPlanId);
    this.paymentStatusState.set('not-started');
  }

  applyPromo(code: string): boolean {
    const normalized = code.trim().toUpperCase();
    this.promoCodeState.set(normalized);
    const applied = normalized === 'WELCOME10';
    this.promoAppliedState.set(applied);
    this.paymentStatusState.set('not-started');
    return applied;
  }

  setPaymentMethod(method: PaymentMethod): void {
    this.paymentMethodState.set(method);
  }

  markRequestReady(): boolean {
    if (!this.requestState() || this.paymentMethodState() !== 'pay-at-property') {
      return false;
    }
    this.paymentStatusState.set('request-ready');
    return true;
  }

  getPropertyPhone(propertyId: PropertyId): string {
    return propertyId === 'rohini' ? '+91 98917 66161' : '+91 98117 66161';
  }

  private today(): string {
    const date = new Date();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }
}

function nextDay(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  const next = new Date(year, month - 1, day + 1);
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`;
}
