import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { TicketService } from './ticket.service';
import { UserService } from './user.service';
import { BillingService } from './billing.service';
import { DiagnosisService } from './diagnosis.service';
import { SurveyService } from './survey.service';
import { RatingModule } from 'primeng/rating';
import { StatusBadge } from './status-badge';
import { Ticket, User, SurveyRecord } from './models';

@Component({
  selector: 'app-ticket-detail',
  imports: [RouterLink, DatePipe, TitleCasePipe, FormsModule, ButtonModule, SelectModule, RatingModule, StatusBadge],
  templateUrl: './ticket-detail.html',
})
export class TicketDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private ticketService = inject(TicketService);
  private userService = inject(UserService);
  private billingService = inject(BillingService);
  private diagnosisService = inject(DiagnosisService);
  private surveyService = inject(SurveyService);

  ticket: Ticket | null = null;
  technicians: User[] = [];
  selectedTechnicianId: string | null = null;
  selectedPriority: string | null = null;
  surveyUrl = '';
  linkCopied = false;
  requiresQuotation = false;
  survey: SurveyRecord | null = null;

  priorities = [
    { label: 'Alta', value: 'alta' },
    { label: 'Media', value: 'media' },
    { label: 'Baja', value: 'baja' },
  ];

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.ticketService.getById(id).subscribe((t) => {
      this.ticket = t;
      this.selectedTechnicianId = t.technicianId;
      this.selectedPriority = t.priority;
      this.surveyUrl = `${window.location.origin}/encuesta/${t.id}`;
    });
    this.diagnosisService.getByTicketId(id).subscribe((diags) => {
      if (diags.length > 0) {
        this.requiresQuotation = diags[0].requiresQuotation;
      }
    });
    this.surveyService.getByTicketId(id).subscribe((surveys) => {
      if (surveys.length > 0) {
        this.survey = surveys[0];
      }
    });
    this.userService.getByRole('technician').subscribe((techs) => {
      this.technicians = techs;
    });
  }

  assignTechnician() {
    if (!this.ticket || !this.selectedTechnicianId) return;
    const tech = this.technicians.find((t) => t.id === this.selectedTechnicianId);
    this.ticketService
      .update(this.ticket.id, {
        technicianId: this.selectedTechnicianId,
        technicianName: tech?.name || null,
        status: 'asignado',
        updatedAt: new Date().toISOString(),
      })
      .subscribe((updated) => {
        this.ticket = updated;
      });
  }

  downloadPdf() {
    if (!this.ticket) return;
    this.billingService.getByTicketId(this.ticket.id).subscribe((records) => {
      if (records.length === 0) return;
      const b = records[0];
      const issuedDate = new Date(b.issuedAt).toLocaleDateString('es-MX');
      const paidLine = b.paidAt ? `<p>Pagada el: ${new Date(b.paidAt).toLocaleDateString('es-MX')}</p>` : '';
      const statusLabel = b.status === 'pagada' ? 'PAGADA' : 'PENDIENTE';
      const statusColor = b.status === 'pagada' ? '#10b981' : '#f59e0b';

      const html = `<!DOCTYPE html><html><head><title>Factura ${b.invoiceNumber}</title>
        <style>
          body { font-family: 'Segoe UI', sans-serif; padding: 40px; color: #334155; }
          .header { display: flex; justify-content: space-between; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; }
          .logo { font-size: 24px; font-weight: bold; color: #6366f1; }
          .invoice-title { font-size: 28px; font-weight: bold; color: #10b981; text-align: right; }
          .invoice-num { font-family: monospace; font-size: 18px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
          .box { border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; }
          .label { font-size: 11px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; }
          .totals { text-align: right; margin-top: 30px; border-top: 2px solid #e2e8f0; padding-top: 20px; }
          .total-row { display: flex; justify-content: flex-end; gap: 40px; margin-bottom: 8px; }
          .grand-total { font-size: 22px; font-weight: bold; color: #10b981; }
          .status { display: inline-block; padding: 4px 12px; border-radius: 20px; color: white; font-size: 12px; font-weight: bold; background: ${statusColor}; }
          @media print { body { padding: 20px; } }
        </style></head><body>
        <div class="header">
          <div><div class="logo">ERP Tickets</div><p style="font-size:12px;color:#94a3b8;">Sistema de Gestion de Servicios</p></div>
          <div style="text-align:right;"><div class="invoice-title">FACTURA</div><div class="invoice-num">${b.invoiceNumber}</div><p>Fecha: ${issuedDate}</p></div>
        </div>
        <div class="grid">
          <div class="box"><div class="label">Cliente</div><p style="font-weight:600;">${b.clientName || b.company || 'N/A'}</p></div>
          <div class="box"><div class="label">Estado</div><p><span class="status">${statusLabel}</span></p>${paidLine}</div>
        </div>
        <div class="box" style="margin-bottom:30px;"><div class="label">Concepto</div><p>${b.concept}</p></div>
        <div class="totals">
          <div class="total-row"><span>Subtotal:</span><span>$${b.subtotal.toLocaleString('es-MX')} MXN</span></div>
          <div class="total-row"><span>IVA (16%):</span><span>$${b.tax.toLocaleString('es-MX')} MXN</span></div>
          <div class="total-row" style="border-top:1px solid #e2e8f0;padding-top:12px;"><span class="grand-total">Total:</span><span class="grand-total">$${b.total.toLocaleString('es-MX')} MXN</span></div>
        </div>
      </body></html>`;

      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(html);
        printWindow.document.close();
        printWindow.onload = () => {
          printWindow.print();
        };
      }
    });
  }

  copySurveyLink() {
    navigator.clipboard.writeText(this.surveyUrl);
    this.linkCopied = true;
    setTimeout(() => (this.linkCopied = false), 3000);
  }

  assignPriority() {
    if (!this.ticket || !this.selectedPriority) return;
    this.ticketService
      .update(this.ticket.id, {
        priority: this.selectedPriority as 'alta' | 'media' | 'baja',
        updatedAt: new Date().toISOString(),
      })
      .subscribe((updated) => {
        this.ticket = updated;
      });
  }
}
