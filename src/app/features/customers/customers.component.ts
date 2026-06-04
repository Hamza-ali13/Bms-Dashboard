import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Customers</h4>
      <button class="btn btn-primary btn-sm"><i class="bi bi-plus-lg me-1"></i>Add Customer</button>
    </div>
    <div class="card"><div class="card-body table-responsive">
      <table class="table table-hover align-middle">
        <thead><tr>
          <th>ID</th><th>Name</th><th>Phone</th><th>CNIC</th>
          <th class="text-end">Bookings</th><th class="text-end">Total Paid</th>
          <th class="text-end">Outstanding</th><th>Last Booking</th>
        </tr></thead>
        <tbody>
          <tr *ngFor="let c of data.customers()">
            <td>{{ c.id }}</td><td>{{ c.name }}</td><td>{{ c.phone }}</td><td>{{ c.cnic }}</td>
            <td class="text-end">{{ c.totalBookings }}</td>
            <td class="text-end">PKR {{ c.totalPaid | number }}</td>
            <td class="text-end" [class.text-danger]="(c.outstanding||0)>0">PKR {{ c.outstanding | number }}</td>
            <td>{{ c.lastBookingDate }}</td>
          </tr>
        </tbody>
      </table>
    </div></div>
  `,
})
export class CustomersComponent { data = inject(DataService); }
