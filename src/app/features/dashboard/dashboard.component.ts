import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, NgApexchartsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <div>
        <h4 class="mb-0">Dashboard</h4>
        <small class="text-muted">Welcome back — here's your venue at a glance.</small>
      </div>
      <a class="btn btn-primary btn-sm" routerLink="/bookings/new"><i class="bi bi-plus-lg me-1"></i>New Booking</a>
    </div>

    <div class="row g-3">
      <div class="col-6 col-md-4 col-xl-2" *ngFor="let k of kpis()">
        <div class="kpi-card h-100">
          <div class="d-flex justify-content-between align-items-start">
            <div>
              <div class="label">{{ k.label }}</div>
              <div class="value mt-2">{{ k.value }}</div>
            </div>
            <div class="icon"><i class="bi" [ngClass]="k.icon"></i></div>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-3 mt-1">
      <div class="col-lg-8">
        <div class="card">
          <div class="card-header">Monthly Revenue</div>
          <div class="card-body">
            <apx-chart
              [series]="revenueChart.series"
              [chart]="revenueChart.chart"
              [xaxis]="revenueChart.xaxis"
              [colors]="revenueChart.colors"
              [stroke]="revenueChart.stroke"
              [dataLabels]="revenueChart.dataLabels"
              [fill]="revenueChart.fill"
            ></apx-chart>
          </div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="card h-100">
          <div class="card-header">Booking Trends</div>
          <div class="card-body">
            <apx-chart
              [series]="trendChart.series"
              [chart]="trendChart.chart"
              [labels]="trendChart.labels"
              [colors]="trendChart.colors"
              [legend]="trendChart.legend"
            ></apx-chart>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-3 mt-1">
      <div class="col-lg-7">
        <div class="card">
          <div class="card-header d-flex justify-content-between align-items-center">
            Upcoming Events
            <a routerLink="/bookings" class="small">View all</a>
          </div>
          <div class="table-responsive">
            <table class="table table-hover mb-0">
              <thead><tr><th>Booking</th><th>Customer</th><th>Venue</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                <tr *ngFor="let b of upcoming()">
                  <td><a [routerLink]="['/bookings', b.id]">{{ b.id }}</a></td>
                  <td>{{ b.customerName }}</td>
                  <td>{{ b.venueName }}</td>
                  <td>{{ b.eventDate }}</td>
                  <td><span class="status-badge" [ngClass]="statusClass(b.status)">{{ b.status }}</span></td>
                </tr>
                <tr *ngIf="!upcoming().length"><td colspan="5" class="text-center text-muted py-4">No upcoming events</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="card h-100">
          <div class="card-header">Recent Activity</div>
          <ul class="list-group list-group-flush">
            <li class="list-group-item d-flex gap-3" *ngFor="let a of activity()">
              <i class="bi bi-circle-fill text-primary mt-1" style="font-size:.5rem"></i>
              <div>
                <div>{{ a.text }}</div>
                <small class="text-muted">{{ a.time }}</small>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  `,
})
export class DashboardComponent {
  private data = inject(DataService);

  kpis = computed(() => {
    const bookings = this.data.bookings();
    const payments = this.data.payments();
    const totalRevenue = payments.reduce((s, p) => s + p.amount, 0);
    const pending = bookings.reduce((s, b) => s + b.remaining, 0);
    return [
      { label: 'Total Bookings', value: bookings.length, icon: 'bi-journal-bookmark-fill' },
      { label: 'Total Revenue', value: 'PKR ' + totalRevenue.toLocaleString(), icon: 'bi-cash-stack' },
      { label: 'Pending Payments', value: 'PKR ' + pending.toLocaleString(), icon: 'bi-hourglass-split' },
      { label: 'Available Dates', value: 142, icon: 'bi-calendar-check' },
      { label: 'Booked Dates', value: bookings.filter(b => b.status !== 'Cancelled').length, icon: 'bi-calendar2-event' },
      { label: 'Cancelled', value: bookings.filter(b => b.status === 'Cancelled').length, icon: 'bi-x-circle' },
    ];
  });

  upcoming = computed(() =>
    [...this.data.bookings()]
      .filter(b => new Date(b.eventDate) >= new Date())
      .sort((a, b) => a.eventDate.localeCompare(b.eventDate))
      .slice(0, 6),
  );

  activity = computed(() => [
    { text: 'New booking BK1005 created by Sara Malik', time: '2 hours ago' },
    { text: 'Payment of PKR 100,000 received for BK1003', time: '5 hours ago' },
    { text: 'Booking BK1002 marked as Paid', time: 'Yesterday' },
    { text: 'Venue "Emerald Marquee" set to Maintenance', time: '2 days ago' },
  ]);

  revenueChart = {
    series: [{ name: 'Revenue (PKR 000s)', data: [320, 410, 280, 540, 690, 720, 580, 760, 880, 920, 1040, 1180] }],
    chart: { type: 'area' as const, height: 300, toolbar: { show: false } },
    xaxis: { categories: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] },
    colors: ['#1d4ed8'],
    stroke: { curve: 'smooth' as const, width: 3 },
    dataLabels: { enabled: false },
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05 } },
  };

  trendChart = {
    series: [42, 28, 18, 12],
    chart: { type: 'donut' as const, height: 300 },
    labels: ['Weddings', 'Walima', 'Corporate', 'Other'],
    colors: ['#1d4ed8', '#3b82f6', '#60a5fa', '#93c5fd'],
    legend: { position: 'bottom' as const },
  };

  statusClass(s: string) {
    return {
      Pending: 'status-pending', Confirmed: 'status-confirmed', Paid: 'status-paid',
      'Partially Paid': 'status-partial', Cancelled: 'status-cancelled',
    }[s] || '';
  }
}
