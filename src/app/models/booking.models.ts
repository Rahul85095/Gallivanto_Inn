export type StayType = 'hourly' | 'overnight';
export type PropertyId = 'badli' | 'rohini';
export type MealPlanId = 'room-only' | 'breakfast' | 'half-board';
export type PaymentMethod = 'pay-at-property' | 'online';
export type PaymentStatus = 'not-started' | 'request-ready' | 'paid';

export interface PropertyLocation {
  readonly id: PropertyId;
  readonly name: string;
  readonly displayName: string;
  readonly address: string;
  readonly phone: string;
  readonly whatsapp: string;
  readonly description: string;
  readonly image: string;
  readonly amenities: readonly string[];
}

export interface HourlyPackage {
  readonly id: '3-hours' | '6-hours' | '12-hours';
  readonly duration: string;
  readonly label: string;
  readonly price: number;
  readonly description: string;
  readonly features: readonly string[];
  readonly popular?: boolean;
}

export interface RoomType {
  readonly id: 'deluxe' | 'executive';
  readonly name: string;
  readonly price: number;
}

export interface BookingRequest {
  readonly stayType: StayType;
  readonly propertyId: PropertyId;
  readonly packageId: string;
  readonly date: string;
  readonly checkoutDate?: string;
  readonly time: string;
  readonly guestName: string;
  readonly phone: string;
}

export interface BookingDraft {
  readonly stayType?: StayType;
  readonly propertyId?: PropertyId;
  readonly packageId?: string;
  readonly date?: string;
  readonly time?: string;
}

export interface MealPlan {
  readonly id: MealPlanId;
  readonly name: string;
  readonly pricePerRoomPerNight: number;
  readonly description: string;
}

export const MEAL_PLANS: readonly MealPlan[] = [
  { id: 'room-only', name: 'Room Only', pricePerRoomPerNight: 0, description: 'Stay with room amenities' },
  { id: 'breakfast', name: 'Breakfast Included', pricePerRoomPerNight: 350, description: 'Breakfast for two per room' },
  { id: 'half-board', name: 'Breakfast + Dinner', pricePerRoomPerNight: 700, description: 'Breakfast and dinner for two per room' }
];

export const PROPERTIES: readonly PropertyLocation[] = [
  {
    id: 'badli',
    name: 'Gallivanto Inn – Badli',
    displayName: 'Gallivanto Inn – Badli (North Delhi)',
    address: 'Building No. 60, Near Primary School, Badli, Delhi – 110042',
    phone: '+91 98117 66161',
    whatsapp: '919811766161',
    description:
      'A calm, well-connected base in North Delhi with easy reach to Badli Industrial Area, Samaypur Badli Metro, Netaji Subhash Place, and the outer-ring commercial belt.',
    image: './images/badli-room.jpg',
    amenities: ['Free Wi-Fi', '24×7 Front Desk', 'In-house Dining', 'Power Backup', 'Parking']
  },
  {
    id: 'rohini',
    name: 'Gallivanto Inn – Rohini',
    displayName: 'Gallivanto Inn – Rohini (Sector 18)',
    address: 'H-3/27, Sector 18, Rohini, Delhi – 110089',
    phone: '+91 98917 66161',
    whatsapp: '919891766161',
    description:
      'Situated in the peaceful residential heart of Rohini Sector 18, close to local markets, major hospitals, Rohini Sector 18-19 Metro Station, and shopping hubs.',
    image: './images/rohini-room.jpg',
    amenities: ['Free Wi-Fi', '24×7 Front Desk', 'Room Service', 'Power Backup', 'Parking']
  }
];

export const HOURLY_PACKAGES: readonly HourlyPackage[] = [
  {
    id: '3-hours',
    duration: '3 Hours',
    label: 'Quick Refresh',
    price: 999,
    description: 'Best for transit layovers, freshening up & short rests.',
    features: [
      'Private air-conditioned deluxe room',
      'High-speed complimentary Wi-Fi',
      'Fresh linen, towels & bath kit',
      'Flexible check-in at Badli or Rohini',
      'Couple & valid government ID friendly'
    ]
  },
  {
    id: '6-hours',
    duration: '6 Hours',
    label: 'Half-Day Comfort',
    price: 1499,
    description: 'Ideal for work-from-hotel, meetings & relaxed daytime breaks.',
    features: [
      'Private air-conditioned deluxe room',
      'Dedicated work desk & fast Wi-Fi',
      'Tea/coffee maker & in-room dining',
      'Free parking & 24×7 power backup',
      'Instant confirmation · zero hidden fees'
    ],
    popular: true
  },
  {
    id: '12-hours',
    duration: '12 Hours',
    label: 'Extended Day / Night',
    price: 2199,
    description: 'Full day-use or short overnight halt without a 24-hour tariff.',
    features: [
      'Spacious deluxe room with cozy bedding',
      'High-speed Wi-Fi & Smart LED TV',
      'Home-style dining menu available',
      '24×7 front desk & prompt housekeeping',
      'Easy upgrade to overnight stay'
    ]
  }
];

export const ROOM_TYPES: readonly RoomType[] = [
  { id: 'deluxe', name: 'Deluxe Room', price: 2499 },
  { id: 'executive', name: 'Executive Room', price: 3299 }
];

export const CHECK_IN_TIMES = [
  '09:00 AM',
  '10:00 AM',
  '12:00 PM',
  '02:00 PM',
  '04:00 PM',
  '06:00 PM',
  '08:00 PM',
  '10:00 PM'
] as const;
