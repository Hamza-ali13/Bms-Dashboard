export type BookingStatus = 'Pending' | 'Confirmed' | 'Partially Paid' | 'Paid' | 'Cancelled';
export type PaymentMethod = 'Cash' | 'Bank Transfer' | 'Cheque' | 'Online Payment';
export type EventType = 'Wedding' | 'Walima' | 'Mehndi' | 'Birthday' | 'Corporate Event' | 'Other';
export type VenueStatus = 'Available' | 'Inactive' | 'Maintenance';

export interface Customer {
  id: string;
  name: string;
  fatherName?: string;
  cnic: string;
  phone: string;
  altPhone?: string;
  email?: string;
  address?: string;
  city?: string;
  notes?: string;
  totalBookings?: number;
  totalPaid?: number;
  outstanding?: number;
  lastBookingDate?: string;
}

export interface Venue {
  id: string;
  name: string;
  location: string;
  city: string;
  capacity: number;
  price: number;
  status: VenueStatus;
  halls: string[];
}

export interface Payment {
  id: string;
  bookingId: string;
  customerName: string;
  amount: number;
  date: string;
  method: PaymentMethod;
  reference?: string;
  remarks?: string;
  status: 'Received' | 'Pending';
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  cnic: string;
  phone: string;
  venueId: string;
  venueName: string;
  hall: string;
  eventType: EventType;
  eventDate: string;   // ISO
  startTime: string;   // HH:mm
  endTime: string;
  guests: number;
  totalAmount: number;
  discount: number;
  finalAmount: number;
  advance: number;
  remaining: number;
  paymentMethod: PaymentMethod;
  status: BookingStatus;
  createdAt: string;
}
