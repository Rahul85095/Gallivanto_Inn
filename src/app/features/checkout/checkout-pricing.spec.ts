import { BookingRequest } from '../../models/booking.models';
import { calculateCheckoutQuote } from './checkout-pricing';

describe('calculateCheckoutQuote', () => {
  it('calculates hourly room charges and preview discount per selected room', () => {
    const quote = calculateCheckoutQuote(
      { ...baseRequest, packageId: '3-hours' },
      2,
      'room-only',
      true
    );

    expect(quote.roomSubtotal).toBe(1998);
    expect(quote.discount).toBe(200);
    expect(quote.mealSubtotal).toBe(0);
    expect(quote.beforeTax).toBe(1798);
  });

  it('includes overnight nights and the selected meal plan for each room', () => {
    const quote = calculateCheckoutQuote({
      ...baseRequest,
      stayType: 'overnight',
      packageId: 'deluxe',
      checkoutDate: '2026-12-18'
    }, 2, 'breakfast', false);

    expect(quote.nights).toBe(2);
    expect(quote.roomSubtotal).toBe(9996);
    expect(quote.mealSubtotal).toBe(1400);
    expect(quote.beforeTax).toBe(11396);
  });

  it('rejects invalid room quantities and overnight date ranges', () => {
    expect(() => calculateCheckoutQuote(baseRequest, 5, 'room-only', false)).toThrow(RangeError);
    expect(() => calculateCheckoutQuote({
      ...baseRequest,
      stayType: 'overnight',
      packageId: 'deluxe',
      checkoutDate: baseRequest.date
    }, 1, 'room-only', false)).toThrow(RangeError);
  });
});

const baseRequest: BookingRequest = {
  stayType: 'hourly',
  propertyId: 'badli',
  packageId: '3-hours',
  date: '2026-12-16',
  time: '12:00 PM',
  guestName: 'Aarav Sharma',
  phone: '9876543210'
};
