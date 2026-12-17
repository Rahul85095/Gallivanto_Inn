import { Component } from '@angular/core';
import { BookingModalComponent } from '../booking-modal/booking-modal.component';
import { BrandStandardsComponent } from '../brand-standards/brand-standards.component';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { HeroBookingWidgetComponent } from '../hero-booking-widget/hero-booking-widget.component';
import { HourlyPackagesComponent } from '../hourly-packages/hourly-packages.component';
import { PropertiesSectionComponent } from '../properties-section/properties-section.component';
import { BookingStateService } from '../../../core/services/booking-state.service';
import { ButtonComponent } from '../../../shared/ui/button/button.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroBookingWidgetComponent,
    HourlyPackagesComponent,
    PropertiesSectionComponent,
    BrandStandardsComponent,
    FooterComponent,
    BookingModalComponent,
    ButtonComponent
  ],
  templateUrl: './home-page.component.html'
})
export class HomePageComponent {
  constructor(readonly booking: BookingStateService) {}
}
