import { Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService } from '../../../core/services/data.service';
import { Booking } from '../../../core/models/models';
import QRCode from 'qrcode';

@Component({
  selector: 'app-booking-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3 no-print">
      <h4 class="mb-0">Booking Details</h4>
      <div class="d-flex gap-2">
        <a class="btn btn-light btn-sm" routerLink="/bookings"><i class="bi bi-arrow-left me-1"></i>Back</a>
        <a *ngIf="b" class="btn btn-outline-primary btn-sm" [routerLink]="['/bookings', b.id, 'edit']"><i class="bi bi-pencil me-1"></i>Edit</a>
        <button class="btn btn-outline-primary btn-sm" (click)="print()"><i class="bi bi-printer me-1"></i>Print</button>
        <button class="btn btn-primary btn-sm" (click)="downloadPdf()"><i class="bi bi-file-earmark-pdf me-1"></i>Download PDF</button>
      </div>
    </div>

    <div class="card" *ngIf="b; else nf">
      <div class="card-body p-4" #slip>
        <div class="d-flex justify-content-between border-bottom pb-3 mb-3">
          <div class="d-flex align-items-center gap-2">
            <i class="bi bi-calendar-heart text-primary" style="font-size: 36px;"></i>
            <div>
              <h3 class="mb-0 text-primary">AvailableDates</h3>
              <small class="text-muted">Venue Booking Management</small>
            </div>
          </div>
          <div class="text-end">
            <h5 class="mb-0">Booking Slip</h5>
            <small class="text-muted">#{{ b.id }}</small><br>
            <small class="text-muted">Issued: {{ b.createdAt }}</small>
          </div>
        </div>

        <div class="row g-4">
          <div class="col-md-6">
            <h6 class="text-primary">Customer Information</h6>
            <table class="table table-sm table-borderless mb-0">
              <tr><th width="40%">Name</th><td>{{ b.customerName }}</td></tr>
              <tr><th>CNIC</th><td>{{ b.cnic }}</td></tr>
              <tr><th>Phone</th><td>{{ b.phone }}</td></tr>
            </table>
          </div>
          <div class="col-md-6">
            <h6 class="text-primary">Venue Information</h6>
            <table class="table table-sm table-borderless mb-0">
              <tr><th width="40%">Venue</th><td>{{ b.venueName }}</td></tr>
              <tr><th>Hall</th><td>{{ b.hall }}</td></tr>
              <tr><th>Status</th><td><span class="status-badge" [ngClass]="cls(b.status)">{{ b.status }}</span></td></tr>
            </table>
          </div>

          <div class="col-md-6">
            <h6 class="text-primary">Event Information</h6>
            <table class="table table-sm table-borderless mb-0">
              <tr><th width="40%">Event Type</th><td>{{ b.eventType }}</td></tr>
              <tr><th>Event Date</th><td>{{ b.eventDate }}</td></tr>
              <tr><th>Time</th><td>{{ b.startTime }} - {{ b.endTime }}</td></tr>
              <tr><th>Guests</th><td>{{ b.guests }}</td></tr>
            </table>
          </div>
          <div class="col-md-6">
            <h6 class="text-primary">Payment Information</h6>
            <table class="table table-sm table-borderless mb-0">
              <tr><th width="40%">Total</th><td>PKR {{ b.totalAmount | number }}</td></tr>
              <tr><th>Discount</th><td>PKR {{ b.discount | number }}</td></tr>
              <tr><th>Final Amount</th><td><strong>PKR {{ b.finalAmount | number }}</strong></td></tr>
              <tr><th>Advance</th><td class="text-success">PKR {{ b.advance | number }}</td></tr>
              <tr><th>Remaining</th><td class="text-danger"><strong>PKR {{ b.remaining | number }}</strong></td></tr>
              <tr><th>Method</th><td>{{ b.paymentMethod }}</td></tr>
            </table>
          </div>
        </div>

        <div class="row mt-4 align-items-end">
          <div class="col-md-8">
            <h6 class="text-primary">Terms & Conditions</h6>
            <ol class="small text-muted mb-0">
              <li>Advance payment is non-refundable in case of cancellation.</li>
              <li>Remaining balance must be cleared one day before the event.</li>
              <li>Any damage to the property will be charged separately.</li>
              <li>Booking is subject to AvailableDates standard policies.</li>
            </ol>
          </div>
          <div class="col-md-4 text-center">
            <img *ngIf="qr" [src]="qr" alt="QR" width="120" height="120">
            <div class="small text-muted">Scan to verify</div>
          </div>
        </div>

        <div class="row mt-5 pt-4">
          <div class="col-6 text-center">
            <div class="border-top pt-2 mx-4">Authorized Signature</div>
          </div>
          <div class="col-6 text-center">
            <div class="border-top pt-2 mx-4">Customer Signature</div>
          </div>
        </div>
      </div>
    </div>
    <ng-template #nf><div class="alert alert-warning">Booking not found.</div></ng-template>
  `,
})
export class BookingDetailsComponent implements OnInit {
  private data = inject(DataService);
  private route = inject(ActivatedRoute);
  @ViewChild('slip') slip?: ElementRef<HTMLElement>;

  b: Booking | undefined;
  qr = '';

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.b = this.data.getBooking(id);
    if (this.b) this.qr = await QRCode.toDataURL(`AvailableDates|${this.b.id}|${this.b.customerName}|${this.b.eventDate}`);
  }
  cls(s: string) {
    return ({ Pending:'status-pending', Confirmed:'status-confirmed', Paid:'status-paid', 'Partially Paid':'status-partial', Cancelled:'status-cancelled' } as Record<string,string>)[s] || '';
  }
  print() { window.print(); }
  async downloadPdf() {
    if (!this.slip) return;
    const html2pdf = (await import('html2pdf.js')).default;
    html2pdf().from(this.slip.nativeElement).set({
      margin: 10, filename: `booking-${this.b?.id}.pdf`, image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    }).save();
  }
}
