import { Injectable, signal } from '@angular/core';
import { Booking, Customer, Payment, Venue } from '../models/models';

const VENUES: Venue[] = [
  { id: 'V001', name: 'Grand Palace Marriage Hall', location: 'Gulberg, Lahore', city: 'Lahore', capacity: 800, price: 250000, status: 'Available', halls: ['Main Hall', 'Garden Lawn'] },
  { id: 'V002', name: 'Royal Banquet Hall', location: 'DHA Phase 5, Karachi', city: 'Karachi', capacity: 500, price: 180000, status: 'Available', halls: ['Crystal Hall', 'Pearl Hall'] },
  { id: 'V003', name: 'Crystal Ballroom', location: 'F-7, Islamabad', city: 'Islamabad', capacity: 350, price: 220000, status: 'Available', halls: ['Main Ballroom'] },
  { id: 'V004', name: 'Emerald Marquee', location: 'Bahria Town, Rawalpindi', city: 'Rawalpindi', capacity: 600, price: 150000, status: 'Maintenance', halls: ['Lawn A', 'Lawn B'] },
];

const CUSTOMERS: Customer[] = [
  { id: 'C001', name: 'Ahmed Khan', fatherName: 'Tariq Khan', cnic: '35202-1234567-1', phone: '0300-1234567', email: 'ahmed@example.com', city: 'Lahore', totalBookings: 2, totalPaid: 350000, outstanding: 50000, lastBookingDate: '2026-05-15' },
  { id: 'C002', name: 'Sara Malik', fatherName: 'Imran Malik', cnic: '42101-9876543-2', phone: '0321-9876543', email: 'sara@example.com', city: 'Karachi', totalBookings: 1, totalPaid: 180000, outstanding: 0, lastBookingDate: '2026-04-02' },
  { id: 'C003', name: 'Bilal Ahmed', fatherName: 'Naveed Ahmed', cnic: '61101-5557788-3', phone: '0333-5557788', email: 'bilal@example.com', city: 'Islamabad', totalBookings: 1, totalPaid: 100000, outstanding: 120000, lastBookingDate: '2026-06-10' },
];

const today = new Date();
const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (n: number) => { const d = new Date(today); d.setDate(d.getDate() + n); return iso(d); };

const BOOKINGS: Booking[] = [
  { id: 'BK1001', customerId: 'C001', customerName: 'Ahmed Khan', cnic: '35202-1234567-1', phone: '0300-1234567', venueId: 'V001', venueName: 'Grand Palace Marriage Hall', hall: 'Main Hall', eventType: 'Wedding', eventDate: addDays(5), startTime: '18:00', endTime: '23:00', guests: 600, totalAmount: 250000, discount: 10000, finalAmount: 240000, advance: 150000, remaining: 90000, paymentMethod: 'Bank Transfer', status: 'Partially Paid', createdAt: addDays(-10) },
  { id: 'BK1002', customerId: 'C002', customerName: 'Sara Malik', cnic: '42101-9876543-2', phone: '0321-9876543', venueId: 'V002', venueName: 'Royal Banquet Hall', hall: 'Crystal Hall', eventType: 'Walima', eventDate: addDays(12), startTime: '19:00', endTime: '23:30', guests: 400, totalAmount: 180000, discount: 0, finalAmount: 180000, advance: 180000, remaining: 0, paymentMethod: 'Online Payment', status: 'Paid', createdAt: addDays(-20) },
  { id: 'BK1003', customerId: 'C003', customerName: 'Bilal Ahmed', cnic: '61101-5557788-3', phone: '0333-5557788', venueId: 'V003', venueName: 'Crystal Ballroom', hall: 'Main Ballroom', eventType: 'Corporate Event', eventDate: addDays(2), startTime: '10:00', endTime: '17:00', guests: 200, totalAmount: 220000, discount: 0, finalAmount: 220000, advance: 100000, remaining: 120000, paymentMethod: 'Cheque', status: 'Confirmed', createdAt: addDays(-3) },
  { id: 'BK1004', customerId: 'C001', customerName: 'Ahmed Khan', cnic: '35202-1234567-1', phone: '0300-1234567', venueId: 'V001', venueName: 'Grand Palace Marriage Hall', hall: 'Garden Lawn', eventType: 'Mehndi', eventDate: addDays(-7), startTime: '17:00', endTime: '22:00', guests: 300, totalAmount: 120000, discount: 5000, finalAmount: 115000, advance: 115000, remaining: 0, paymentMethod: 'Cash', status: 'Paid', createdAt: addDays(-30) },
  { id: 'BK1005', customerId: 'C002', customerName: 'Sara Malik', cnic: '42101-9876543-2', phone: '0321-9876543', venueId: 'V002', venueName: 'Royal Banquet Hall', hall: 'Pearl Hall', eventType: 'Birthday', eventDate: addDays(20), startTime: '16:00', endTime: '20:00', guests: 120, totalAmount: 90000, discount: 0, finalAmount: 90000, advance: 0, remaining: 90000, paymentMethod: 'Cash', status: 'Pending', createdAt: addDays(-1) },
];

const PAYMENTS: Payment[] = [
  { id: 'PY5001', bookingId: 'BK1001', customerName: 'Ahmed Khan', amount: 150000, date: addDays(-9), method: 'Bank Transfer', reference: 'TXN-22188', status: 'Received' },
  { id: 'PY5002', bookingId: 'BK1002', customerName: 'Sara Malik', amount: 180000, date: addDays(-15), method: 'Online Payment', reference: 'STR-99812', status: 'Received' },
  { id: 'PY5003', bookingId: 'BK1003', customerName: 'Bilal Ahmed', amount: 100000, date: addDays(-2), method: 'Cheque', reference: 'CHQ-44120', status: 'Received' },
  { id: 'PY5004', bookingId: 'BK1004', customerName: 'Ahmed Khan', amount: 115000, date: addDays(-25), method: 'Cash', status: 'Received' },
];

@Injectable({ providedIn: 'root' })
export class DataService {
  readonly venues = signal<Venue[]>(VENUES);
  readonly customers = signal<Customer[]>(CUSTOMERS);
  readonly bookings = signal<Booking[]>(BOOKINGS);
  readonly payments = signal<Payment[]>(PAYMENTS);

  addBooking(b: Booking) { this.bookings.update(list => [b, ...list]); }
  updateBooking(b: Booking) {
    this.bookings.update(list => list.map(x => x.id === b.id ? b : x));
  }
  deleteBooking(id: string) {
    this.bookings.update(list => list.filter(b => b.id !== id));
  }
  getBooking(id: string) {
    return this.bookings().find(b => b.id === id);
  }
  addPayment(p: Payment) {
    this.payments.update(list => [p, ...list]);
    const booking = this.getBooking(p.bookingId);
    if (booking) {
      const advance = booking.advance + p.amount;
      const remaining = Math.max(0, booking.finalAmount - advance);
      const status: Booking['status'] = remaining === 0 ? 'Paid' : 'Partially Paid';
      this.updateBooking({ ...booking, advance, remaining, status });
    }
  }
  nextBookingId() {
    const max = this.bookings().reduce((m, b) => Math.max(m, parseInt(b.id.replace(/\D/g, '')) || 0), 1000);
    return 'BK' + (max + 1);
  }
  nextPaymentId() {
    const max = this.payments().reduce((m, p) => Math.max(m, parseInt(p.id.replace(/\D/g, '')) || 0), 5000);
    return 'PY' + (max + 1);
  }
}
