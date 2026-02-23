import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, NgClass, TitleCasePipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { TicketService } from './ticket.service';
import { StatusBadge } from './status-badge';
import { Ticket } from './models';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe, NgClass, TitleCasePipe, TableModule, ButtonModule, Tag, StatusBadge],
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private ticketService = inject(TicketService);
  tickets: Ticket[] = [];
  summaryCards: { label: string; count: number; icon: string; color: string; accent: string; iconClass: string }[] = [];

  ngOnInit() {
    this.ticketService.getAll().subscribe((tickets) => {
      this.tickets = tickets.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      this.buildSummary();
    });
  }

  buildSummary() {
    const open = this.tickets.filter((t) => t.status === 'abierto').length;
    const inProgress = this.tickets.filter((t) =>
      ['asignado', 'en_coordinacion', 'diagnostico', 'cotizacion', 'en_servicio'].includes(t.status)
    ).length;
    const completed = this.tickets.filter((t) =>
      ['firmado', 'facturado', 'completado'].includes(t.status)
    ).length;

    this.summaryCards = [
      { label: 'Total Tickets', count: this.tickets.length, icon: 'pi pi-ticket', color: '#6366f1', accent: 'neu-accent-indigo', iconClass: 'neu-icon-indigo' },
      { label: 'Abiertos', count: open, icon: 'pi pi-exclamation-circle', color: '#f43f5e', accent: 'neu-accent-rose', iconClass: 'neu-icon-rose' },
      { label: 'En Proceso', count: inProgress, icon: 'pi pi-spin pi-cog', color: '#f59e0b', accent: 'neu-accent-amber', iconClass: 'neu-icon-amber' },
      { label: 'Completados', count: completed, icon: 'pi pi-check-circle', color: '#10b981', accent: 'neu-accent-emerald', iconClass: 'neu-icon-emerald' },
    ];
  }

  getTypeSeverity(type: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    const map: Record<string, 'success' | 'info' | 'warn' | 'danger' | 'secondary'> = {
      poliza: 'info',
      venta: 'success',
      garantia: 'warn',
    };
    return map[type] || 'secondary';
  }

  getPrioritySeverity(priority: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    const map: Record<string, 'success' | 'info' | 'warn' | 'danger' | 'secondary'> = {
      alta: 'danger',
      media: 'warn',
      baja: 'info',
    };
    return map[priority] || 'secondary';
  }
}
