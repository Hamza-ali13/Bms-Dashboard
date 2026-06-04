import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h4 class="mb-3">Settings</h4>
    <div class="row g-3">
      <div class="col-lg-6">
        <div class="card">
          <div class="card-header">Company Profile</div>
          <form [formGroup]="form" class="card-body row g-3">
            <div class="col-md-6"><label class="form-label">Company Name</label><input class="form-control" formControlName="company"></div>
            <div class="col-md-6"><label class="form-label">Phone</label><input class="form-control" formControlName="phone"></div>
            <div class="col-12"><label class="form-label">Address</label><input class="form-control" formControlName="address"></div>
            <div class="col-md-6"><label class="form-label">Currency</label><input class="form-control" formControlName="currency"></div>
            <div class="col-md-6"><label class="form-label">Tax (%)</label><input class="form-control" formControlName="tax" type="number"></div>
            <div class="col-12 text-end"><button type="button" class="btn btn-primary btn-sm">Save Changes</button></div>
          </form>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="card">
          <div class="card-header">Preferences</div>
          <div class="card-body">
            <div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox" checked><label class="form-check-label">Email notifications</label></div>
            <div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox" checked><label class="form-check-label">SMS notifications</label></div>
            <div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox"><label class="form-check-label">Dark mode</label></div>
            <div class="form-check form-switch"><input class="form-check-input" type="checkbox" checked><label class="form-check-label">Auto-confirm bookings</label></div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class SettingsComponent {
  form = new FormBuilder().group({
    company: ['AvailableDates'], phone: ['+92 300 0000000'],
    address: ['Lahore, Pakistan'], currency: ['PKR'], tax: [0],
  });
}
