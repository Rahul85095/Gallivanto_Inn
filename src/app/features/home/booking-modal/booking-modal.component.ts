import { Component, computed, effect, Signal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookingStateService } from '../../../core/services/booking-state.service';
import {
  BookingRequest,
  CHECK_IN_TIMES,
  HOURLY_PACKAGES,
  PropertyId,
  PROPERTIES,
  ROOM_TYPES,
  StayType
} from '../../../models/booking.models';
import { ButtonComponent } from '../../../shared/ui/button/button.component';
import { FormFieldComponent } from '../../../shared/ui/form-field/form-field.component';
import { ModalDialogComponent } from '../../../shared/ui/modal-dialog/modal-dialog.component';
import { INDIAN_PHONE_PATTERN, localDateString, notPastDate, sanitizeGuestName } from '../../../shared/validation/booking-validators';

@Component({
  selector: 'app-booking-modal',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, ButtonComponent, FormFieldComponent, ModalDialogComponent],
  templateUrl: './booking-modal.component.html'
})
export class BookingModalComponent {
  readonly packages = HOURLY_PACKAGES;
  readonly roomTypes = ROOM_TYPES;
  readonly times = CHECK_IN_TIMES;
  readonly properties = PROPERTIES;
  readonly today = localDateString();
  readonly submitError = signal('');
  readonly request: Signal<BookingRequest | null>;
  readonly selectedProperty = computed(() => {
    const request = this.request();
    return request ? PROPERTIES[request.propertyId === 'badli' ? 0 : 1] : null;
  });
  readonly confirmationReference = computed(() => {
    const request = this.request();
    return request ? `GI-${request.date.replaceAll('-', '')}-${request.phone.slice(-4)}` : '';
  });
  readonly whatsappHref = computed(() => {
    const request = this.request();
    const property = this.selectedProperty();
    if (!request || !property) {
      return '';
    }
    const packageName = this.selectedPlan(request);
    const message = [
      'Hello Gallivanto Inn! I would like to confirm my reservation request:',
      `Reference: ${this.confirmationReference()}`,
      `Property: ${property.name}`,
      `Stay: ${request.stayType === 'hourly' ? 'Hourly' : 'Overnight'} · ${packageName}`,
      `Check-in: ${request.date} at ${request.time}`,
      `Guest: ${request.guestName} (${request.phone})`
    ].join('\n');
    return `https://wa.me/${property.whatsapp}?text=${encodeURIComponent(message)}`;
  });

  readonly form: FormGroup<{
    stayType: FormControl<StayType>;
    propertyId: FormControl<PropertyId>;
    packageId: FormControl<string>;
    date: FormControl<string>;
    time: FormControl<string>;
    guestName: FormControl<string>;
    phone: FormControl<string>;
    website: FormControl<string>;
  }>;

  constructor(
    formBuilder: NonNullableFormBuilder,
    readonly booking: BookingStateService
  ) {
    this.request = booking.request;
    this.form = formBuilder.group({
      stayType: formBuilder.control<StayType>('hourly', Validators.required),
      propertyId: formBuilder.control<PropertyId>('badli', Validators.required),
      packageId: formBuilder.control('3-hours', Validators.required),
      date: formBuilder.control(this.today, [Validators.required, notPastDate]),
      time: formBuilder.control('12:00 PM', Validators.required),
      guestName: formBuilder.control('', [
        Validators.required,
        Validators.maxLength(60),
        Validators.pattern(/^[A-Za-z][A-Za-z .'-]{1,59}$/)
      ]),
      phone: formBuilder.control('', [
        Validators.required,
        Validators.maxLength(15),
        Validators.pattern(INDIAN_PHONE_PATTERN)
      ]),
      website: formBuilder.control('')
    });

    effect(() => {
      if (!this.booking.isModalOpen()) {
        return;
      }
      const draft = this.booking.draft();
      this.submitError.set('');
      this.form.reset({
        stayType: draft.stayType,
        propertyId: draft.propertyId,
        packageId: draft.packageId,
        date: draft.date,
        time: draft.time,
        guestName: '',
        phone: '',
        website: ''
      });
    });
  }

  setStayType(stayType: StayType): void {
    this.form.controls.stayType.setValue(stayType);
    this.form.controls.packageId.setValue(stayType === 'hourly' ? '3-hours' : 'deluxe');
  }

  sanitizeGuestName(): void {
    const control = this.form.controls.guestName;
    const cleaned = sanitizeGuestName(control.value);
    if (cleaned !== control.value) {
      control.setValue(cleaned, { emitEvent: false });
    }
  }

  submit(): void {
    this.submitError.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    const request: BookingRequest = {
      stayType: values.stayType,
      propertyId: values.propertyId,
      packageId: values.packageId,
      date: values.date,
      time: values.time,
      guestName: values.guestName.trim(),
      phone: values.phone.trim()
    };

    if (!this.booking.submitBooking(request, values.website)) {
      this.submitError.set('Please wait a moment before preparing another reservation request.');
    }
  }

  selectedPlan(request: BookingRequest): string {
    if (request.stayType === 'hourly') {
      const selectedPackage = this.packages.find((stay) => stay.id === request.packageId);
      return selectedPackage ? `${selectedPackage.duration} · ₹${selectedPackage.price.toLocaleString('en-IN')}` : 'Hourly stay';
    }
    const room = this.roomTypes.find((item) => item.id === request.packageId);
    return room ? `${room.name} · ₹${room.price.toLocaleString('en-IN')}/night` : 'Overnight stay';
  }
}
