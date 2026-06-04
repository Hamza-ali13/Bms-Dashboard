# AvailableDates — Venue Booking Management Dashboard

A modern, responsive **Admin Dashboard** for managing marriage halls, banquet halls,
ballrooms, bookings, payments and venue availability.

Built with **Angular 20 + TypeScript + Bootstrap 5 + FullCalendar + ApexCharts**
in a clean **white & blue** theme.

## Features

- Collapsible sidebar + top navbar with search, notifications, quick-add booking
- **Dashboard** — 6 KPI cards, monthly revenue area chart, booking-trend donut, upcoming events, recent activity
- **Bookings** — searchable/filterable grid with view/edit/delete/export CSV
- **New / Edit Booking** — Reactive form with live calculation:
  `Final = Total − Discount` and `Remaining = Final − Advance`
- **Calendar** — FullCalendar (month/week/day/list) with color-coded statuses,
  drag-drop, venue/city/status filters, click-date to create
- **Venues** — card grid with capacity, price, status, halls
- **Customers** — customer ledger with totals & outstanding balance
- **Payments** — list + record-payment form, auto-updates booking balance
- **Reports** — monthly bookings bar, venue occupancy donut, payment collection trend, customer history
- **Booking Details / Printable Slip** — A4 layout with company logo, QR code,
  signatures, **Print** and **Download PDF** buttons
- **Settings** — company profile & preferences
- **Login** screen

## Run locally

```bash
npm install
npm start
```

Open http://localhost:4200.

## Build

```bash
npm run build
```

## Project structure

```
src/app/
├── core/
│   ├── models/        # TypeScript interfaces
│   └── services/      # DataService (signals-based mock data)
├── shared/components/ # Sidebar + Navbar shell
└── features/
    ├── dashboard/
    ├── bookings/
    │   ├── booking-list/
    │   ├── booking-form/
    │   └── booking-details/
    ├── calendar/
    ├── venues/
    ├── customers/
    ├── payments/
    ├── reports/
    ├── settings/
    └── auth/
```

All data is mocked in `DataService` using Angular signals — replace with your
HTTP API when wiring to a backend.
