import { Routes } from '@angular/router';

export const routes: Routes = [
  // Rutas publicas - sin layout
  { path: 'solicitud', loadComponent: () => import('./client-form').then((m) => m.ClientForm) },
  { path: 'encuesta/:ticketId', loadComponent: () => import('./survey').then((m) => m.Survey) },
  {
    path: '',
    loadComponent: () => import('./layout').then((m) => m.Layout),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./dashboard').then((m) => m.Dashboard) },
      { path: 'tickets/:id', loadComponent: () => import('./ticket-detail').then((m) => m.TicketDetail) },
      { path: 'technician', loadComponent: () => import('./technician-view').then((m) => m.TechnicianView) },
      { path: 'technicians', loadComponent: () => import('./technicians').then((m) => m.Technicians) },
      { path: 'diagnosis/:ticketId', loadComponent: () => import('./diagnosis').then((m) => m.Diagnosis) },
      { path: 'quotation/:ticketId', loadComponent: () => import('./quotation').then((m) => m.QuotationPage) },
      { path: 'service-order/:ticketId', loadComponent: () => import('./service-order').then((m) => m.ServiceOrder) },
      { path: 'billing/:ticketId', loadComponent: () => import('./billing').then((m) => m.Billing) },
    ],
  },
];
