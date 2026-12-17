import { Component } from '@angular/core';
import { BookingStateService } from '../../../core/services/booking-state.service';
import { PropertyId, PROPERTIES, StayType } from '../../../models/booking.models';
import { BadgeComponent } from '../../../shared/ui/badge/badge.component';
import { ButtonComponent } from '../../../shared/ui/button/button.component';
import { CardComponent } from '../../../shared/ui/card/card.component';

@Component({
  selector: 'app-properties-section',
  standalone: true,
  imports: [BadgeComponent, ButtonComponent, CardComponent],
  templateUrl: './properties-section.component.html'
})
export class PropertiesSectionComponent {
  readonly properties = PROPERTIES;

  constructor(private readonly booking: BookingStateService) {}

  book(propertyId: PropertyId, stayType: StayType): void {
    this.booking.openBooking({ propertyId, stayType, packageId: stayType === 'hourly' ? '3-hours' : 'deluxe' });
  }
}
