import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Payments</h4>
      <button class="btn btn-primary btn-sm" (click)="showForm.set(!showForm())"><i class="bi bi-plus-lg me-1"></i>Record Payment</button>
    </div>

    <div class="card mb-3" *ngIf="showForm()">
      <div class="card-header">Record New Payment</div>
      <form [formGroup]="form" (ngSubmit)="save()" class="card-body row g-3">
        <div class="col-md-4">
          <label class="form-label">Booking *</label>
          <select class="form-select" formControlName="bookingId">
            <option value="">Select Booking</option>
            <option *ngFor="let b of data.bookings()" [value]="b.id">{{ b.id }} — {{ b.customerName }} (Remaining: PKR {{ b.remaining | number }})</option>
          </select>
        </div>
        <div class="col-md-3"><label class="form-label">Amount *</label><input type="number" class="form-control" formControlName="amount" /></div>
        <div class="col-md-3">
          <label class="form-label">Method</label>
          <select class="form-select" formControlName="method">
            <option>Cash</option><option>Bank Transfer</option><option>Cheque</option><option>Online Payment</option>
          </select>
        </div>
        <div class="col-md-2"><label class="form-label">Reference</label><input class="form-control" formControlName="reference" /></div>
        <div class="col-12"><label class="form-label">Remarks</label><input class="form-control" formControlName="remarks" /></div>
        <div class="col-12 text-end">
          <button type="button" class="btn btn-light btn-sm me-2" (click)="showForm.set(false)">Cancel</button>
          <button type="submit" class="btn btn-primary btn-sm" [disabled]="form.invalid">Save Payment</button>
        </div>
      </form>
    </div>

    <div class="card"><div class="card-body table-responsive">
      <table class="table table-hover align-middle">
        <thead><tr><th>Payment ID</th><th>Booking</th><th>Customer</th><th class="text-end">Amount</th><th>Date</th><th>Method</th><th>Reference</th><th>Status</th></tr></thead>
        <tbody>
          <tr *ngFor="let p of data.payments()">
            <td><strong>{{ p.id }}</strong></td><td>{{ p.bookingId }}</td><td>{{ p.customerName }}</td>
            <td class="text-end">PKR {{ p.amount | number }}</td>
            <td>{{ p.date }}</td><td>{{ p.method }}</td><td>{{ p.reference }}</td>
            <td><span class="status-badge status-paid">{{ p.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div></div>
  `,
})
export class PaymentsComponent {
  data = inject(DataService);
  fb = inject(FormBuilder);
  showForm = signal(false);
  form = this.fb.group({
    bookingId: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(1)]],
    method: ['Cash'],
    reference: [''],
    remarks: [''],
  });
  save() {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const booking = this.data.getBooking(v.bookingId!);
    this.data.addPayment({
      id: this.data.nextPaymentId(),
      bookingId: v.bookingId!,
      customerName: booking?.customerName ?? '',
      amount: Number(v.amount), date: new Date().toISOString().slice(0,10),
      method: v.method as any, reference: v.reference ?? '', remarks: v.remarks ?? '',
      status: 'Received',
    });
    this.form.reset({ bookingId: '', amount: 0, method: 'Cash', reference: '', remarks: '' });
    this.showForm.set(false);
  }
}
