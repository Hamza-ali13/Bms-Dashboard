import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';
import { DataService } from '../../core/services/data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule, FullCalendarModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Venue Availability Calendar</h4>
      <div class="d-flex gap-3 small">
        <span><i class="bi bi-square-fill text-success"></i> Available</span>
        <span><i class="bi bi-square-fill text-primary"></i> Reserved</span>
        <span><i class="bi bi-square-fill text-danger"></i> Fully Booked</span>
        <span><i class="bi bi-square-fill text-warning"></i> Tentative</span>
        <span><i class="bi bi-square-fill text-secondary"></i> Maintenance</span>
      </div>
    </div>

    <div class="card mb-3">
      <div class="card-body row g-2 align-items-end">
        <div class="col-md-3">
          <label class="form-label small mb-1">Venue</label>
          <select class="form-select form-select-sm" [(ngModel)]="venueFilter">
            <option value="">All Venues</option>
            <option *ngFor="let v of data.venues()" [value]="v.name">{{ v.name }}</option>
          </select>
        </div>
        <div class="col-md-3">
          <label class="form-label small mb-1">City</label>
          <select class="form-select form-select-sm" [(ngModel)]="cityFilter">
            <option value="">All Cities</option>
            <option *ngFor="let c of cities()">{{ c }}</option>
          </select>
        </div>
        <div class="col-md-3">
          <label class="form-label small mb-1">Status</label>
          <select class="form-select form-select-sm" [(ngModel)]="statusFilter">
            <option value="">All Status</option>
            <option>Pending</option><option>Confirmed</option><option>Partially Paid</option><option>Paid</option><option>Cancelled</option>
          </select>
        </div>
      </div>
    </div>

    <div class="card"><div class="card-body">
      <full-calendar [options]="options()"></full-calendar>
    </div></div>
  `,
})
export class CalendarComponent {
  data = inject(DataService);
  router = inject(Router);
  venueFilter = signal('');
  cityFilter = signal('');
  statusFilter = signal('');

  cities = computed(() => Array.from(new Set(this.data.venues().map(v => v.city))));

  events = computed(() => {
    return this.data.bookings()
      .filter(b => (!this.venueFilter() || b.venueName === this.venueFilter()))
      .filter(b => (!this.statusFilter() || b.status === this.statusFilter()))
      .filter(b => {
        if (!this.cityFilter()) return true;
        const v = this.data.venues().find(x => x.id === b.venueId);
        return v?.city === this.cityFilter();
      })
      .map(b => ({
        id: b.id,
        title: `${b.venueName} — ${b.eventType}`,
        start: b.eventDate,
        backgroundColor: this.color(b.status),
        borderColor: this.color(b.status),
      }));
  });

  color(s: string) {
    return ({ Pending:'#f59e0b', Confirmed:'#1d4ed8', 'Partially Paid':'#3b82f6', Paid:'#16a34a', Cancelled:'#dc2626' } as Record<string,string>)[s] || '#1d4ed8';
  }

  options = computed<CalendarOptions>(() => ({
    plugins: [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    headerToolbar: { left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek' },
    height: 'auto',
    editable: true,
    selectable: true,
    events: this.events(),
    eventClick: (info) => this.router.navigate(['/bookings', info.event.id]),
    dateClick: (info) => {
      if (confirm(`Create booking on ${info.dateStr}?`)) this.router.navigate(['/bookings/new'], { queryParams: { date: info.dateStr } });
    },
  }));
}
