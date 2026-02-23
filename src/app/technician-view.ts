import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TicketService } from './ticket.service';
import { StatusBadge } from './status-badge';
import { Ticket } from './models';

@Component({
  selector: 'app-technician-view',
  imports: [RouterLink, DatePipe, ButtonModule, StatusBadge],
  templateUrl: './technician-view.html',
})
export class TechnicianView implements OnInit {
  private ticketService = inject(TicketService);
  tickets: Ticket[] = [];

  ngOnInit() {
    this.ticketService.getAll().subscribe((all) => {
      this.tickets = all.filter((t) => t.technicianId != null);
    });
  }
}
