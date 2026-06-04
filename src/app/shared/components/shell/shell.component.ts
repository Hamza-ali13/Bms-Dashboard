import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shell">
      <aside class="app-sidebar" [class.collapsed]="collapsed()" [class.open]="mobileOpen()">
        <div class="brand">
          <i class="bi bi-calendar-heart"></i>
          <span class="brand-text">AvailableDates</span>
        </div>
        <nav class="nav flex-column">
          <a class="nav-link" routerLink="/dashboard" routerLinkActive="active"><i class="bi bi-grid-1x2-fill"></i><span class="label">Dashboard</span></a>
          <a class="nav-link" routerLink="/bookings" routerLinkActive="active"><i class="bi bi-journal-bookmark-fill"></i><span class="label">Bookings</span></a>
          <a class="nav-link" routerLink="/calendar" routerLinkActive="active"><i class="bi bi-calendar3"></i><span class="label">Calendar</span></a>
          <a class="nav-link" routerLink="/venues" routerLinkActive="active"><i class="bi bi-building"></i><span class="label">Venues</span></a>
          <a class="nav-link" routerLink="/customers" routerLinkActive="active"><i class="bi bi-people-fill"></i><span class="label">Customers</span></a>
          <a class="nav-link" routerLink="/payments" routerLinkActive="active"><i class="bi bi-credit-card-2-front"></i><span class="label">Payments</span></a>
          <a class="nav-link" routerLink="/reports" routerLinkActive="active"><i class="bi bi-bar-chart-line"></i><span class="label">Reports</span></a>
          <a class="nav-link" routerLink="/settings" routerLinkActive="active"><i class="bi bi-gear"></i><span class="label">Settings</span></a>
          <a class="nav-link" (click)="logout()" style="cursor:pointer"><i class="bi bi-box-arrow-right"></i><span class="label">Logout</span></a>
        </nav>
      </aside>

      <div class="app-main">
        <header class="app-navbar">
          <button class="btn btn-light btn-sm" (click)="toggleSidebar()" title="Toggle sidebar">
            <i class="bi bi-list"></i>
          </button>
          <div class="search">
            <div class="input-group input-group-sm">
              <span class="input-group-text bg-transparent border-0"><i class="bi bi-search"></i></span>
              <input class="form-control" placeholder="Search bookings, customers, venues..." />
            </div>
          </div>
          <div class="ms-auto d-flex align-items-center gap-3">
            <span class="text-muted small d-none d-md-inline"><i class="bi bi-calendar-event me-1"></i>{{ today }}</span>
            <button class="btn btn-primary btn-sm" routerLink="/bookings/new"><i class="bi bi-plus-lg me-1"></i>Quick Add Booking</button>
            <button class="btn btn-light btn-sm position-relative" title="Notifications">
              <i class="bi bi-bell"></i>
              <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style="font-size:.6rem">3</span>
            </button>
            <div class="d-flex align-items-center gap-2">
              <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style="width:34px;height:34px;font-weight:600">A</div>
              <div class="d-none d-md-block">
                <div style="font-size:.85rem;font-weight:600">Admin</div>
                <div class="text-muted" style="font-size:.7rem">Administrator</div>
              </div>
            </div>
          </div>
        </header>
        <main class="app-content">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class ShellComponent {
  collapsed = signal(false);
  mobileOpen = signal(false);
  today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' });

  constructor(private router: Router) {}
  toggleSidebar() {
    if (window.innerWidth < 768) this.mobileOpen.update(v => !v);
    else this.collapsed.update(v => !v);
  }
  logout() { this.router.navigateByUrl('/login'); }
}
