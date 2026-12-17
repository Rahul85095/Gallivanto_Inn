import { Component } from '@angular/core';
import { BookingStateService } from '../../../core/services/booking-state.service';
import { ButtonComponent } from '../../../shared/ui/button/button.component';
import { CardComponent } from '../../../shared/ui/card/card.component';

@Component({
  selector: 'app-brand-standards',
  standalone: true,
  imports: [ButtonComponent, CardComponent],
  templateUrl: './brand-standards.component.html'
})
export class BrandStandardsComponent {
  readonly pillars = [
    { icon: '⌂', title: 'Restful Rooms', text: 'Fresh linen, comfortable mattresses, climate-controlled AC, and quiet interiors crafted for uninterrupted rest.' },
    { icon: '☕', title: 'Home-style Dining', text: 'Freshly prepared Indian meals, snacks, and hot masala chai or coffee served right to your room.' },
    { icon: '◷', title: 'Round-the-clock Service', text: '24×7 front desk support, prompt housekeeping, and help with late-night or early-morning check-ins.' },
    { icon: '⌖', title: 'Well-connected', text: 'Strategically located near Delhi Metro stations, Outer Ring Road, GT Karnal Road, and business corridors.' }
  ] as const;

  constructor(readonly booking: BookingStateService) {}
}
