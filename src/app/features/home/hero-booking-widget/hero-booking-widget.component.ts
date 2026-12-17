import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookingStateService } from '../../../core/services/booking-state.service';
import { CHECK_IN_TIMES, HOURLY_PACKAGES, PropertyId, ROOM_TYPES, StayType } from '../../../models/booking.models';
import { ButtonComponent } from '../../../shared/ui/button/button.component';
import { localDateString, notPastDate } from '../../../shared/validation/booking-validators';

@Component({
  selector: 'app-hero-booking-widget',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent],
  templateUrl: './hero-booking-widget.component.html'
})
export class HeroBookingWidgetComponent {
  readonly mode = signal<StayType>('hourly');
  readonly packages = HOURLY_PACKAGES;
  readonly roomTypes = ROOM_TYPES;
  readonly times = CHECK_IN_TIMES;
  readonly today = localDateString();
  readonly form: FormGroup<{
    propertyId: FormControl<PropertyId>;
    packageId: FormControl<string>;
    roomType: FormControl<string>;
    date: FormControl<string>;
    time: FormControl<string>;
  }>;

  constructor(
    formBuilder: NonNullableFormBuilder,
    readonly booking: BookingStateService
  ) {
    this.form = formBuilder.group({
      propertyId: formBuilder.control<PropertyId>('badli', Validators.required),
      packageId: formBuilder.control('3-hours', Validators.required),
      roomType: formBuilder.control('deluxe', Validators.required),
      date: formBuilder.control(this.today, [Validators.required, notPastDate]),
      time: formBuilder.control('12:00 PM', Validators.required)
    });
  }

  setMode(mode: StayType): void {
    this.mode.set(mode);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    this.booking.openBooking({
      stayType: this.mode(),
      propertyId: values.propertyId,
      packageId: this.mode() === 'hourly' ? values.packageId : values.roomType,
      date: values.date,
      time: values.time
    });
  }

}
