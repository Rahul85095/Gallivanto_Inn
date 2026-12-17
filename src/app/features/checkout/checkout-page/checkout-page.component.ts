import { CommonModule } from '@angular/common';
import { Component, computed, Signal, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BookingStateService } from '../../../core/services/booking-state.service';
import {
  CHECK_IN_TIMES,
  BookingRequest,
  HOURLY_PACKAGES,
  MealPlan,
  MEAL_PLANS,
  PropertyId,
  PROPERTIES,
  ROOM_TYPES,
  StayType
} from '../../../models/booking.models';
import { ButtonComponent } from '../../../shared/ui/button/button.component';
import { localDateString, notPastDate } from '../../../shared/validation/booking-validators';
import { validDateRange } from '../../../shared/validation/date-range.validator';
import { calculateCheckoutQuote } from '../checkout-pricing';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, ButtonComponent],
  templateUrl: './checkout-page.component.html'
})
export class CheckoutPageComponent {
  readonly properties = PROPERTIES;
  readonly hourlyPackages = HOURLY_PACKAGES;
  readonly roomTypes = ROOM_TYPES;
  readonly mealPlans = MEAL_PLANS;
  readonly checkInTimes = CHECK_IN_TIMES;
  readonly today = localDateString();
  readonly promoMessage = signal('');
  readonly requestReady = computed(() => this.booking.paymentStatus() === 'request-ready');
  readonly currentRequest: Signal<BookingRequest | null>;
  readonly selectedProperty = computed(() => {
    const request = this.currentRequest();
    return request ? PROPERTIES[request.propertyId === 'badli' ? 0 : 1] : null;
  });
  readonly quote = computed(() => {
    const request = this.currentRequest();
    if (!request) {
      return null;
    }

    return calculateCheckoutQuote(
      request,
      this.booking.roomCount(),
      this.booking.mealPlanId(),
      this.booking.promoApplied()
    );
  });
  readonly confirmationReference = computed(() => {
    const request = this.currentRequest();
    return request ? `GI-${request.date.replaceAll('-', '')}-${request.phone.slice(-4)}` : '';
  });
  readonly whatsappHref = computed(() => {
    const request = this.currentRequest();
    const property = this.selectedProperty();
    const quote = this.quote();
    if (!request || !property || !quote) {
      return '';
    }

    const stayLabel = request.stayType === 'hourly'
      ? this.hourlyPackages.find((item) => item.id === request.packageId)?.duration ?? 'Hourly stay'
      : quote.planName;
    const message = [
      'Hello Gallivanto Inn, please confirm availability for this reservation request:',
      `Reference: ${this.confirmationReference()}`,
      `Property: ${property.name}`,
      `Stay: ${stayLabel}`,
      `Check-in: ${request.date} at ${request.time}`,
      ...(request.stayType === 'overnight' ? [`Check-out: ${request.checkoutDate ?? ''} (${quote.nights} night${quote.nights === 1 ? '' : 's'})`] : []),
      `Rooms: ${this.booking.roomCount()}`,
      ...(request.stayType === 'overnight' ? [`Meal plan: ${quote.mealPlanName}`] : []),
      `Guest: ${request.guestName} (${request.phone})`,
      `Estimated total before applicable taxes: INR ${quote.beforeTax.toLocaleString('en-IN')}`,
      'Please confirm availability and final charges. No online payment has been made.'
    ].join('\n');

    return `https://wa.me/${property.whatsapp}?text=${encodeURIComponent(message)}`;
  });
  readonly datesForm: FormGroup<{
    checkInDate: FormControl<string>;
    checkOutDate: FormControl<string>;
    checkInTime: FormControl<string>;
  }>;
  readonly promoControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.maxLength(24), Validators.pattern(/^[A-Za-z0-9-]*$/)]
  });

  constructor(
    formBuilder: NonNullableFormBuilder,
    readonly booking: BookingStateService
  ) {
    this.currentRequest = booking.request;
    const request = booking.request();
    const checkInDate = request?.date ?? this.today;
    const checkOutDate = request?.checkoutDate ?? nextDay(checkInDate);
    this.datesForm = formBuilder.group(
      {
        checkInDate: formBuilder.control(checkInDate, [Validators.required, notPastDate]),
        checkOutDate: formBuilder.control(checkOutDate, [Validators.required, notPastDate]),
        checkInTime: formBuilder.control(request?.time ?? '12:00 PM', Validators.required)
      },
      { validators: request?.stayType === 'overnight' ? validDateRange : null }
    );

    this.datesForm.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      if (this.datesForm.valid) {
        const dates = this.datesForm.getRawValue();
        this.booking.updateStayDates(dates.checkInDate, dates.checkOutDate);
        this.booking.updateCheckInTime(dates.checkInTime);
      }
    });
  }

  selectStayType(stayType: StayType): void {
    const request = this.currentRequest();
    if (!request || request.stayType === stayType) {
      return;
    }

    this.booking.setStayType(stayType);
  }

  selectProperty(propertyId: PropertyId): void {
    this.booking.selectProperty(propertyId);
  }

  onPropertyChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (value === 'badli' || value === 'rohini') {
      this.selectProperty(value);
    }
  }

  selectPlan(packageId: string): void {
    this.booking.selectPackage(packageId);
  }

  selectMealPlan(mealPlan: MealPlan): void {
    this.booking.setMealPlan(mealPlan.id);
  }

  applyPromo(): void {
    if (this.promoControl.invalid || !this.promoControl.value.trim()) {
      this.promoMessage.set('Enter a valid promo code.');
      return;
    }
    const applied = this.booking.applyPromo(this.promoControl.value);
    this.promoMessage.set(applied
      ? 'Preview discount applied. The property will validate eligibility and final pricing.'
      : 'That code is not recognized in this preview.');
  }

  prepareRequest(): void {
    if (!this.currentRequest() || this.datesForm.invalid || (this.quote()?.nights ?? 0) < 1) {
      this.datesForm.markAllAsTouched();
      return;
    }
    this.booking.markRequestReady();
  }

  formatDate(date: string): string {
    if (!date) {
      return '';
    }
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC'
    }).format(new Date(`${date}T00:00:00Z`));
  }

  readonly roomNames = {
    deluxe: 'Deluxe Room',
    executive: 'Executive Room',
    '3-hours': '3-hour day-use room',
    '6-hours': '6-hour day-use room',
    '12-hours': '12-hour day-use room'
  } as const;
}

function nextDay(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  const next = new Date(year, month - 1, day + 1);
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`;
}
