import { Component, signal } from '@angular/core';
import { BookingStateService } from '../../../core/services/booking-state.service';
import { ButtonComponent } from '../../../shared/ui/button/button.component';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  readonly menuOpen = signal(false);

  constructor(readonly booking: BookingStateService) {}

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
