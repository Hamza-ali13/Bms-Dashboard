import { Component, computed, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DataService } from '../../../core/services/data.service';
import { Booking } from '../../../core/models/models';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <div>
        <h4 class="mb-0">{{ editingId ? 'Edit Booking' : 'New Booking' }}</h4>
        <small class="text-muted">Fill in customer, event and payment details</small>
      </div>
      <a class="btn btn-light btn-sm" routerLink="/bookings"><i class="bi bi-arrow-left me-1"></i>Back</a>
    </div>

    <form [formGroup]="form" (ngSubmit)="save()">
      <div class="row g-3">
        <div class="col-lg-8">
          <div class="card mb-3">
            <div class="card-header">Customer Information</div>
            <div class="card-body row g-3">
              <div class="col-md-6"><label class="form-label">Customer Name *</label><input class="form-control" formControlName="customerName" /></div>
              <div class="col-md-6"><label class="form-label">Father Name</label><input class="form-control" formControlName="fatherName" /></div>
              <div class="col-md-6"><label class="form-label">CNIC *</label><input class="form-control" formControlName="cnic" placeholder="00000-0000000-0" /></div>
              <div class="col-md-6"><label class="form-label">Phone *</label><input class="form-control" formControlName="phone" /></div>
              <div class="col-md-6"><label class="form-label">Alternative Phone</label><input class="form-control" formControlName="altPhone" /></div>
              <div class="col-md-6"><label class="form-label">Email</label><input class="form-control" formControlName="email" /></div>
              <div class="col-md-8"><label class="form-label">Address</label><input class="form-control" formControlName="address" /></div>
              <div class="col-md-4"><label class="form-label">City</label><input class="form-control" formControlName="city" /></div>
              <div class="col-12"><label class="form-label">Notes</label><textarea class="form-control" rows="2" formControlName="notes"></textarea></div>
            </div>
          </div>

          <div class="card mb-3">
            <div class="card-header">Event Information</div>
            <div class="card-body row g-3">
              <div class="col-md-6">
                <label class="form-label">Venue *</label>
                <select class="form-select" formControlName="venueId" (change)="onVenueChange()">
                  <option value="">Select Venue</option>
                  <option *ngFor="let v of data.venues()" [value]="v.id">{{ v.name }}</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">Hall</label>
                <select class="form-select" formControlName="hall">
                  <option value="">Select Hall</option>
                  <option *ngFor="let h of availableHalls()" [value]="h">{{ h }}</option>
                </select>
              </div>
              <div class="col-md-4">
                <label class="form-label">Event Type *</label>
                <select class="form-select" formControlName="eventType">
                  <option>Wedding</option><option>Walima</option><option>Mehndi</option><option>Birthday</option><option>Corporate Event</option><option>Other</option>
                </select>
              </div>
              <div class="col-md-4"><label class="form-label">Event Date *</label><input type="date" class="form-control" formControlName="eventDate" /></div>
              <div class="col-md-2"><label class="form-label">Start</label><input type="time" class="form-control" formControlName="startTime" /></div>
              <div class="col-md-2"><label class="form-label">End</label><input type="time" class="form-control" formControlName="endTime" /></div>
              <div class="col-md-4"><label class="form-label">Expected Guests</label><input type="number" class="form-control" formControlName="guests" /></div>
            </div>
          </div>

          <div class="card mb-3">
            <div class="card-header">Payment Information</div>
            <div class="card-body row g-3">
              <div class="col-md-4"><label class="form-label">Total Amount</label><input type="number" class="form-control" formControlName="totalAmount" /></div>
              <div class="col-md-4"><label class="form-label">Discount</label><input type="number" class="form-control" formControlName="discount" /></div>
              <div class="col-md-4"><label class="form-label">Advance Payment</label><input type="number" class="form-control" formControlName="advance" /></div>
              <div class="col-md-4">
                <label class="form-label">Payment Method</label>
                <select class="form-select" formControlName="paymentMethod">
                  <option>Cash</option><option>Bank Transfer</option><option>Cheque</option><option>Online Payment</option>
                </select>
              </div>
              <div class="col-md-4">
                <label class="form-label">Booking Status</label>
                <select class="form-select" formControlName="status">
                  <option>Pending</option><option>Confirmed</option><option>Partially Paid</option><option>Paid</option><option>Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card sticky-top" style="top:80px">
            <div class="card-header">Live Calculation</div>
            <div class="card-body">
              <div class="d-flex justify-content-between mb-2"><span class="text-muted">Total Amount</span><strong>PKR {{ form.value.totalAmount || 0 | number }}</strong></div>
              <div class="d-flex justify-content-between mb-2"><span class="text-muted">Discount</span><strong>- PKR {{ form.value.discount || 0 | number }}</strong></div>
              <hr>
              <div class="d-flex justify-content-between mb-2"><span class="text-muted">Final Amount</span><strong class="text-primary">PKR {{ calc().final | number }}</strong></div>
              <div class="d-flex justify-content-between mb-2"><span class="text-muted">Advance Paid</span><strong class="text-success">PKR {{ form.value.advance || 0 | number }}</strong></div>
              <hr>
              <div class="d-flex justify-content-between"><span class="text-muted">Remaining Balance</span><strong class="text-danger fs-5">PKR {{ calc().remaining | number }}</strong></div>

              <div class="d-grid gap-2 mt-4">
                <button type="submit" class="btn btn-primary" [disabled]="form.invalid"><i class="bi bi-check2 me-1"></i>{{ editingId ? 'Update Booking' : 'Save Booking' }}</button>
                <a routerLink="/bookings" class="btn btn-light">Cancel</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  `,
})
export class BookingFormComponent implements OnInit {
  fb = inject(FormBuilder);
  data = inject(DataService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  editingId: string | null = null;

  form = this.fb.group({
    customerName: ['', Validators.required],
    fatherName: [''],
    cnic: ['', Validators.required],
    phone: ['', Validators.required],
    altPhone: [''],
    email: [''],
    address: [''],
    city: [''],
    notes: [''],
    venueId: ['', Validators.required],
    hall: [''],
    eventType: ['Wedding'],
    eventDate: ['', Validators.required],
    startTime: ['18:00'],
    endTime: ['23:00'],
    guests: [100],
    totalAmount: [0],
    discount: [0],
    advance: [0],
    paymentMethod: ['Cash'],
    status: ['Pending'],
  });

  availableHalls = computed(() => {
    const v = this.data.venues().find(x => x.id === this.form.value.venueId);
    return v?.halls ?? [];
  });

  calc() {
    const v = this.form.getRawValue();

    const t = Number(v.totalAmount) || 0;
    const d = Number(v.discount) || 0;
    const a = Number(v.advance) || 0;

    const final = t - d;

    return {
      final,
      remaining: Math.max(0, final - a)
    };
  }
  ngOnInit() {
    this.editingId = this.route.snapshot.paramMap.get('id');
    if (this.editingId) {
      const b = this.data.getBooking(this.editingId);
      if (b) {
        this.form.patchValue({
          customerName: b.customerName, cnic: b.cnic, phone: b.phone,
          venueId: b.venueId, hall: b.hall, eventType: b.eventType,
          eventDate: b.eventDate, startTime: b.startTime, endTime: b.endTime,
          guests: b.guests, totalAmount: b.totalAmount, discount: b.discount,
          advance: b.advance, paymentMethod: b.paymentMethod, status: b.status,
        });
      }
    }
    this.form.valueChanges.subscribe(() => { });
  }

  onVenueChange() { this.form.patchValue({ hall: '' }); }

  save() {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const venue = this.data.venues().find(x => x.id === v.venueId);
    const { final, remaining } = this.calc();
    const booking: Booking = {
      id: this.editingId ?? this.data.nextBookingId(),
      customerId: 'C' + Date.now().toString().slice(-4),
      customerName: v.customerName!, cnic: v.cnic!, phone: v.phone!,
      venueId: v.venueId!, venueName: venue?.name ?? '', hall: v.hall ?? '',
      eventType: v.eventType as any, eventDate: v.eventDate!,
      startTime: v.startTime!, endTime: v.endTime!, guests: Number(v.guests),
      totalAmount: Number(v.totalAmount), discount: Number(v.discount),
      finalAmount: final, advance: Number(v.advance), remaining,
      paymentMethod: v.paymentMethod as any, status: v.status as any,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    if (this.editingId) this.data.updateBooking(booking);
    else this.data.addBooking(booking);
    this.router.navigate(['/bookings', booking.id]);
  }
}
