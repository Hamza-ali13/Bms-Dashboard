import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'app-venues',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Venues</h4>
      <button class="btn btn-primary btn-sm"><i class="bi bi-plus-lg me-1"></i>Add Venue</button>
    </div>
    <div class="row g-3">
      <div class="col-md-6 col-xl-4" *ngFor="let v of data.venues()">
        <div class="card h-100">
          <div class="card-body">
            <div class="d-flex justify-content-between">
              <h5 class="text-primary mb-1">{{ v.name }}</h5>
              <span class="status-badge" [ngClass]="{
                'status-paid': v.status==='Available',
                'status-cancelled': v.status==='Inactive',
                'status-pending': v.status==='Maintenance'
              }">{{ v.status }}</span>
            </div>
            <p class="text-muted small mb-2"><i class="bi bi-geo-alt me-1"></i>{{ v.location }}</p>
            <div class="d-flex justify-content-between border-top pt-2">
              <span><i class="bi bi-people me-1 text-primary"></i>{{ v.capacity }} guests</span>
              <strong class="text-primary">PKR {{ v.price | number }}</strong>
            </div>
            <div class="mt-2 small text-muted">Halls: {{ v.halls.join(', ') }}</div>
            <div class="d-flex gap-2 mt-3">
              <button class="btn btn-light btn-sm flex-fill"><i class="bi bi-pencil me-1"></i>Edit</button>
              <a routerLink="/calendar" class="btn btn-outline-primary btn-sm flex-fill"><i class="bi bi-calendar me-1"></i>Calendar</a>
              <button class="btn btn-light btn-sm text-danger"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class VenuesComponent { data = inject(DataService); }
