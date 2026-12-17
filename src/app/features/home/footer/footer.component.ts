import { Component } from '@angular/core';
import { BookingStateService } from '../../../core/services/booking-state.service';
import { PROPERTIES } from '../../../models/booking.models';
import { ButtonComponent } from '../../../shared/ui/button/button.component';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  readonly properties = PROPERTIES;

  constructor(readonly booking: BookingStateService) {}
}
