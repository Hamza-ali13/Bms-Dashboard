import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DataService } from '../../../core/services/data.service';
import { Booking } from '../../../core/models/models';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Bookings</h4>
      <a class="btn btn-primary btn-sm" routerLink="/bookings/new"><i class="bi bi-plus-lg me-1"></i>New Booking</a>
    </div>

    <div class="card">
      <div class="card-body">
        <div class="row g-2 mb-3">
          <div class="col-md-4"><input class="form-control form-control-sm" placeholder="Search by name, CNIC, phone, ID..." [(ngModel)]="search" /></div>
          <div class="col-md-3">
            <select class="form-select form-select-sm" [(ngModel)]="statusFilter">
              <option value="">All Status</option>
              <option>Pending</option><option>Confirmed</option><option>Partially Paid</option><option>Paid</option><option>Cancelled</option>
            </select>
          </div>
          <div class="col-md-3">
            <select class="form-select form-select-sm" [(ngModel)]="venueFilter">
              <option value="">All Venues</option>
              <option *ngFor="let v of data.venues()">{{ v.name }}</option>
            </select>
          </div>
          <div class="col-md-2 text-end">
            <button class="btn btn-outline-primary btn-sm" (click)="exportCsv()"><i class="bi bi-download me-1"></i>Export</button>
          </div>
        </div>

        <div class="table-responsive">
          <table class="table table-hover align-middle">
            <thead>
              <tr>
                <th>Booking ID</th><th>Customer</th><th>CNIC</th><th>Phone</th>
                <th>Venue</th><th>Event Type</th><th>Date</th><th class="text-end">Guests</th>
                <th class="text-end">Total</th><th class="text-end">Advance</th><th class="text-end">Remaining</th>
                <th>Status</th><th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let b of filtered()">
                <td><a [routerLink]="['/bookings', b.id]" class="text-primary fw-semibold">{{ b.id }}</a></td>
                <td>{{ b.customerName }}</td>
                <td>{{ b.cnic }}</td>
                <td>{{ b.phone }}</td>
                <td>{{ b.venueName }}<br><small class="text-muted">{{ b.hall }}</small></td>
                <td>{{ b.eventType }}</td>
                <td>{{ b.eventDate }}<br><small class="text-muted">{{ b.startTime }} - {{ b.endTime }}</small></td>
                <td class="text-end">{{ b.guests }}</td>
                <td class="text-end">{{ b.finalAmount | number }}</td>
                <td class="text-end">{{ b.advance | number }}</td>
                <td class="text-end fw-semibold" [class.text-danger]="b.remaining>0">{{ b.remaining | number }}</td>
                <td><span class="status-badge" [ngClass]="statusClass(b.status)">{{ b.status }}</span></td>
                <td class="text-end">
                  <div class="btn-group btn-group-sm">
                    <a class="btn btn-light" [routerLink]="['/bookings', b.id]" title="View"><i class="bi bi-eye"></i></a>
                    <a class="btn btn-light" [routerLink]="['/bookings', b.id, 'edit']" title="Edit"><i class="bi bi-pencil"></i></a>
                    <button class="btn btn-light text-danger" (click)="del(b)" title="Delete"><i class="bi bi-trash"></i></button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="!filtered().length"><td colspan="13" class="text-center text-muted py-4">No bookings found.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
})
export class BookingListComponent {
  data = inject(DataService);
  search = signal('');
  statusFilter = signal('');
  venueFilter = signal('');

  filtered = computed(() => {
    const q = this.search().toLowerCase();
    return this.data.bookings().filter(b =>
      (!q || b.customerName.toLowerCase().includes(q) || b.cnic.includes(q) || b.phone.includes(q) || b.id.toLowerCase().includes(q)) &&
      (!this.statusFilter() || b.status === this.statusFilter()) &&
      (!this.venueFilter() || b.venueName === this.venueFilter())
    );
  });

  statusClass(s: string) {
    return ({ Pending:'status-pending', Confirmed:'status-confirmed', Paid:'status-paid', 'Partially Paid':'status-partial', Cancelled:'status-cancelled' } as Record<string,string>)[s] || '';
  }
  del(b: Booking) { if (confirm(`Delete booking ${b.id}?`)) this.data.deleteBooking(b.id); }
  exportCsv() {
    const rows = [['ID','Customer','CNIC','Phone','Venue','Hall','EventType','Date','Guests','Total','Advance','Remaining','Status']];
    this.filtered().forEach(b => rows.push([b.id,b.customerName,b.cnic,b.phone,b.venueName,b.hall,b.eventType,b.eventDate,String(b.guests),String(b.finalAmount),String(b.advance),String(b.remaining),b.status]));
    const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'bookings.csv'; a.click();
    URL.revokeObjectURL(url);
  }
}
