import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { TicketService } from './ticket.service';

@Component({
  selector: 'app-client-form',
  imports: [FormsModule, InputTextModule, TextareaModule, ButtonModule],
  templateUrl: './client-form.html',
  styles: `
    .neu-type-card {
      background: var(--neu-bg);
      box-shadow: var(--neu-shadow-raised-sm);
      border: 2px solid transparent;
    }

    .neu-type-card:hover {
      box-shadow: var(--neu-shadow-raised);
    }

    .neu-type-active {
      box-shadow: var(--neu-shadow-inset-sm) !important;
      border-color: var(--neu-accent) !important;
      background: linear-gradient(145deg, #e0eaf5, #d5dfea);
    }
  `,
})
export class ClientForm {
  private ticketService = inject(TicketService);

  submitted = false;
  submittedFolio = '';

  ticketTypes = [
    { label: 'Poliza de Mantenimiento', value: 'poliza', icon: 'pi pi-shield', color: '#6366f1' },
    { label: 'Venta de Equipo', value: 'venta', icon: 'pi pi-shopping-cart', color: '#14b8a6' },
    { label: 'Solicitud de Garantia', value: 'garantia', icon: 'pi pi-verified', color: '#f59e0b' },
  ];

  form = {
    type: 'poliza',
    clientName: '',
    contactPhone: '',
    contactEmail: '',
    equipmentType: '',
    serialNumber: '',
    policyNumber: '',
    title: '',
    description: '',
  };

  onSubmit() {
    const now = new Date().toISOString();
    const folio = `TK-2026-${String(Date.now()).slice(-3)}`;

    this.ticketService
      .create({
        folio,
        type: this.form.type as 'poliza' | 'venta' | 'garantia',
        status: 'abierto',
        priority: 'media',
        title: this.form.title,
        description: this.form.description,
        clientId: 5,
        clientName: this.form.clientName,
        company: '',
        technicianId: null,
        technicianName: null,
        createdAt: now,
        updatedAt: now,
        contactPhone: this.form.contactPhone,
        contactEmail: this.form.contactEmail,
        equipmentType: this.form.equipmentType,
        serialNumber: this.form.serialNumber || null,
        policyNumber: this.form.policyNumber || null,
      })
      .subscribe((ticket) => {
        this.submitted = true;
        this.submittedFolio = ticket.folio;
      });
  }
}
