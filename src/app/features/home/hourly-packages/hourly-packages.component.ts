import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingStateService } from '../../../core/services/booking-state.service';
import { HOURLY_PACKAGES } from '../../../models/booking.models';
import { BadgeComponent } from '../../../shared/ui/badge/badge.component';
import { ButtonComponent } from '../../../shared/ui/button/button.component';
import { CardComponent } from '../../../shared/ui/card/card.component';

@Component({
  selector: 'app-hourly-packages',
  standalone: true,
  imports: [CommonModule, BadgeComponent, ButtonComponent, CardComponent],
  templateUrl: './hourly-packages.component.html'
})
export class HourlyPackagesComponent {
  readonly packages = HOURLY_PACKAGES;

  constructor(private readonly booking: BookingStateService) {}

  book(packageId: string): void {
    this.booking.openBooking({ stayType: 'hourly', packageId });
  }
}
