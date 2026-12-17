import { TestBed } from '@angular/core/testing';
import { BookingRequest } from '../../models/booking.models';
import { BookingStateService } from './booking-state.service';

describe('BookingStateService', () => {
  let booking: BookingStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    booking = TestBed.inject(BookingStateService);
  });

  it('opens the modal with a selected property and package', () => {
    booking.openBooking({ propertyId: 'rohini', packageId: '6-hours' });

    expect(booking.isModalOpen()).toBe(true);
    expect(booking.draft().propertyId).toBe('rohini');
    expect(booking.draft().packageId).toBe('6-hours');
  });

  it('selects a valid default room when an overnight booking is opened', () => {
    booking.openBooking({ stayType: 'overnight' });

    expect(booking.draft().packageId).toBe('deluxe');
  });

  it('rejects honeypot submissions without recording a booking request', () => {
    expect(booking.submitBooking(validRequest, 'https://spam.example')).toBe(false);
    expect(booking.request()).toBeNull();
  });

  it('accepts a request and rate-limits an immediate duplicate', () => {
    expect(booking.submitBooking(validRequest, '')).toBe(true);
    expect(booking.submitBooking(validRequest, '')).toBe(false);
    expect(booking.request()).toEqual(validRequest);
  });

  it('only prepares a payment request for a selected pay-at-property booking', () => {
    expect(booking.markRequestReady()).toBe(false);
    booking.submitBooking(validRequest, '');
    booking.setPaymentMethod('online');

    expect(booking.markRequestReady()).toBe(false);
    expect(booking.paymentStatus()).toBe('not-started');
  });
});

const validRequest: BookingRequest = {
  stayType: 'hourly',
  propertyId: 'badli',
  packageId: '3-hours',
  date: '2026-12-16',
  time: '12:00 PM',
  guestName: 'Aarav Sharma',
  phone: '+91 98765 43210'
};
