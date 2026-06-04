import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  template: `
    <h4 class="mb-3">Reports</h4>
    <div class="row g-3 mb-3">
      <div class="col-md-3" *ngFor="let r of summary()">
        <div class="kpi-card">
          <div class="label">{{ r.label }}</div>
          <div class="value">{{ r.value }}</div>
        </div>
      </div>
    </div>

    <div class="row g-3">
      <div class="col-lg-6">
        <div class="card"><div class="card-header">Bookings Per Month</div>
          <div class="card-body">
            <apx-chart [series]="bookingsChart.series" [chart]="bookingsChart.chart"
              [xaxis]="bookingsChart.xaxis" [colors]="bookingsChart.colors"
              [dataLabels]="bookingsChart.dataLabels" [plotOptions]="bookingsChart.plotOptions"></apx-chart>
          </div>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="card"><div class="card-header">Venue Occupancy %</div>
          <div class="card-body">
            <apx-chart [series]="occupancyChart.series" [chart]="occupancyChart.chart"
              [labels]="occupancyChart.labels" [colors]="occupancyChart.colors" [legend]="occupancyChart.legend"></apx-chart>
          </div>
        </div>
      </div>
      <div class="col-12">
        <div class="card"><div class="card-header">Payment Collection Trend</div>
          <div class="card-body">
            <apx-chart [series]="collectionChart.series" [chart]="collectionChart.chart"
              [xaxis]="collectionChart.xaxis" [colors]="collectionChart.colors" [stroke]="collectionChart.stroke"></apx-chart>
          </div>
        </div>
      </div>
    </div>

    <div class="card mt-3">
      <div class="card-header d-flex justify-content-between">
        Customer History Report
        <button class="btn btn-sm btn-outline-primary" onclick="window.print()"><i class="bi bi-printer me-1"></i>Print</button>
      </div>
      <div class="card-body table-responsive">
        <table class="table table-sm">
          <thead><tr><th>Customer</th><th>Bookings</th><th>Paid</th><th>Outstanding</th><th>Last Booking</th></tr></thead>
          <tbody>
            <tr *ngFor="let c of data.customers()">
              <td>{{ c.name }}</td><td>{{ c.totalBookings }}</td>
              <td>PKR {{ c.totalPaid | number }}</td>
              <td class="text-danger">PKR {{ c.outstanding | number }}</td>
              <td>{{ c.lastBookingDate }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class ReportsComponent {
  data = inject(DataService);

  summary = computed(() => {
    const b = this.data.bookings();
    const p = this.data.payments();
    return [
      { label: 'Daily Bookings', value: b.filter(x => x.eventDate === new Date().toISOString().slice(0,10)).length },
      { label: 'Monthly Bookings', value: b.length },
      { label: 'Revenue', value: 'PKR ' + p.reduce((s,x)=>s+x.amount,0).toLocaleString() },
      { label: 'Pending Payments', value: 'PKR ' + b.reduce((s,x)=>s+x.remaining,0).toLocaleString() },
    ];
  });

  bookingsChart = {
    series: [{ name: 'Bookings', data: [8, 12, 9, 14, 18, 22, 17, 20, 25, 28, 30, 34] }],
    chart: { type: 'bar' as const, height: 320, toolbar: { show: false } },
    xaxis: { categories: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] },
    colors: ['#1d4ed8'],
    dataLabels: { enabled: false },
    plotOptions: { bar: { borderRadius: 6, columnWidth: '55%' } },
  };
  occupancyChart = {
    series: [78, 62, 45, 30],
    chart: { type: 'donut' as const, height: 320 },
    labels: ['Grand Palace', 'Royal Banquet', 'Crystal Ballroom', 'Emerald Marquee'],
    colors: ['#1d4ed8', '#3b82f6', '#60a5fa', '#93c5fd'],
    legend: { position: 'bottom' as const },
  };
  collectionChart = {
    series: [{ name: 'Collected (PKR 000s)', data: [180, 220, 260, 310, 290, 380, 420, 460, 510, 580, 640, 720] }],
    chart: { type: 'line' as const, height: 320, toolbar: { show: false } },
    xaxis: { categories: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] },
    colors: ['#1d4ed8'],
    stroke: { curve: 'smooth' as const, width: 3 },
  };
}
