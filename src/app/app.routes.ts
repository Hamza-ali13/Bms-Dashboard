import { Routes } from '@angular/router';
import { ShellComponent } from './shared/components/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'bookings', loadComponent: () => import('./features/bookings/booking-list/booking-list.component').then(m => m.BookingListComponent) },
      { path: 'bookings/new', loadComponent: () => import('./features/bookings/booking-form/booking-form.component').then(m => m.BookingFormComponent) },
      { path: 'bookings/:id', loadComponent: () => import('./features/bookings/booking-details/booking-details.component').then(m => m.BookingDetailsComponent) },
      { path: 'bookings/:id/edit', loadComponent: () => import('./features/bookings/booking-form/booking-form.component').then(m => m.BookingFormComponent) },
      { path: 'calendar', loadComponent: () => import('./features/calendar/calendar.component').then(m => m.CalendarComponent) },
      { path: 'venues', loadComponent: () => import('./features/venues/venues.component').then(m => m.VenuesComponent) },
      { path: 'customers', loadComponent: () => import('./features/customers/customers.component').then(m => m.CustomersComponent) },
      { path: 'payments', loadComponent: () => import('./features/payments/payments.component').then(m => m.PaymentsComponent) },
      { path: 'reports', loadComponent: () => import('./features/reports/reports.component').then(m => m.ReportsComponent) },
      { path: 'settings', loadComponent: () => import('./features/settings/settings.component').then(m => m.SettingsComponent) },
    ],
  },
  { path: 'login', loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent) },
  { path: '**', redirectTo: 'dashboard' },
];
