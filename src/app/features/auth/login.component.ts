import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center" style="background: linear-gradient(135deg, #1e3a8a, #3b82f6);">
      <div class="card shadow-lg" style="width: 100%; max-width: 420px;">
        <div class="card-body p-4">
          <div class="text-center mb-4">
            <i class="bi bi-calendar-heart text-primary" style="font-size: 48px;"></i>
            <h3 class="mt-2 mb-0">AvailableDates</h3>
            <small class="text-muted">Venue Booking Management</small>
          </div>
          <form [formGroup]="form" (ngSubmit)="login()">
            <div class="mb-3"><label class="form-label">Email</label><input class="form-control" formControlName="email" placeholder="admin@availabledates.com"></div>
            <div class="mb-3"><label class="form-label">Password</label><input type="password" class="form-control" formControlName="password" placeholder="••••••••"></div>
            <button type="submit" class="btn btn-primary w-100" [disabled]="form.invalid"><i class="bi bi-box-arrow-in-right me-1"></i>Sign In</button>
          </form>
          <p class="text-center text-muted small mt-3 mb-0">Demo — any credentials will work.</p>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
  fb = inject(FormBuilder);
  router = inject(Router);
  form = this.fb.group({ email: ['admin@availabledates.com', [Validators.required, Validators.email]], password: ['admin123', Validators.required] });
  login() { this.router.navigateByUrl('/dashboard'); }
}
