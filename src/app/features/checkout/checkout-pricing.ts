import {
  BookingRequest,
  HOURLY_PACKAGES,
  MEAL_PLANS,
  MealPlanId,
  ROOM_TYPES
} from '../../models/booking.models';
import { nightsBetween } from '../../shared/validation/date-range.validator';

export interface CheckoutQuote {
  readonly nights: number;
  readonly planName: string;
  readonly roomSubtotal: number;
  readonly mealPlanName: string;
  readonly mealSubtotal: number;
  readonly discount: number;
  readonly beforeTax: number;
}

export function calculateCheckoutQuote(
  request: BookingRequest,
  roomCount: number,
  mealPlanId: MealPlanId,
  promoApplied: boolean
): CheckoutQuote {
  if (!Number.isInteger(roomCount) || roomCount < 1 || roomCount > 4) {
    throw new RangeError('Room count must be between 1 and 4.');
  }

  const isHourly = request.stayType === 'hourly';
  const selectedPlan = isHourly
    ? HOURLY_PACKAGES.find((item) => item.id === request.packageId)
    : ROOM_TYPES.find((item) => item.id === request.packageId);
  if (!selectedPlan) {
    throw new RangeError('The selected booking package is not supported.');
  }

  const selectedMeal = MEAL_PLANS.find((item) => item.id === mealPlanId);
  if (!selectedMeal) {
    throw new RangeError('The selected meal plan is not supported.');
  }

  const nights = isHourly
    ? 1
    : request.checkoutDate
      ? nightsBetween(request.date, request.checkoutDate)
      : 0;
  if (nights < 1) {
    throw new RangeError('An overnight stay must include at least one night.');
  }

  const planName = 'name' in selectedPlan
    ? selectedPlan.name
    : `${selectedPlan.duration} Day-use`;
  const roomSubtotal = selectedPlan.price * nights * roomCount;
  const mealSubtotal = isHourly
    ? 0
    : selectedMeal.pricePerRoomPerNight * nights * roomCount;
  const discount = promoApplied ? Math.round(roomSubtotal * 0.1) : 0;

  return {
    nights,
    planName,
    roomSubtotal,
    mealPlanName: selectedMeal.name,
    mealSubtotal,
    discount,
    beforeTax: roomSubtotal + mealSubtotal - discount
  };
}
