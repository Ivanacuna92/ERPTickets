import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { TextareaModule } from 'primeng/textarea';
import { Tag } from 'primeng/tag';
import { BillingService } from './billing.service';
import { TicketService } from './ticket.service';
import { BillingRecord } from './models';

@Component({
  selector: 'app-billing',
  imports: [FormsModule, CurrencyPipe, DatePipe, ButtonModule, InputTextModule, InputNumberModule, TextareaModule, Tag],
  templateUrl: './billing.html',
})
export class Billing implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private billingService = inject(BillingService);
  private ticketService = inject(TicketService);

  ticketId = '';
  billing: BillingRecord | null = null;

  form = {
    clientName: '',
    concept: '',
    subtotal: 0,
  };

  get tax() {
    return Math.round(this.form.subtotal * 0.16 * 100) / 100;
  }

  get total() {
    return Math.round((this.form.subtotal + this.tax) * 100) / 100;
  }

  ngOnInit() {
    this.ticketId = this.route.snapshot.paramMap.get('ticketId')!;
    this.billingService.getByTicketId(this.ticketId).subscribe((records) => {
      if (records.length > 0) {
        this.billing = records[0];
      }
    });
  }

  createInvoice() {
    const invoiceNumber = `FAC-2026-${String(Date.now()).slice(-4)}`;
    this.billingService
      .create({
        ticketId: this.ticketId,
        serviceOrderId: 0,
        invoiceNumber,
        concept: this.form.concept,
        subtotal: this.form.subtotal,
        tax: this.tax,
        total: this.total,
        status: 'pendiente',
        issuedAt: new Date().toISOString(),
        paidAt: null,
        clientId: 0,
        clientName: this.form.clientName,
        company: '',
        rfc: '',
      })
      .subscribe((b) => {
        this.billing = b;
        this.ticketService
          .update(this.ticketId, { status: 'facturado', updatedAt: new Date().toISOString() })
          .subscribe();
      });
  }

  markAsPaid() {
    if (!this.billing) return;
    this.billingService
      .update(this.billing.id as string, { status: 'pagada', paidAt: new Date().toISOString() })
      .subscribe((b) => {
        this.billing = b;
        this.ticketService
          .update(this.ticketId, { status: 'completado', updatedAt: new Date().toISOString() })
          .subscribe();
      });
  }

  downloadInvoice() {
    if (!this.billing) return;
    const b = this.billing;
    const issuedDate = new Date(b.issuedAt).toLocaleDateString('es-MX');
    const paidLine = b.paidAt ? `<p>Pagada el: ${new Date(b.paidAt).toLocaleDateString('es-MX')}</p>` : '';
    const statusLabel = b.status === 'pagada' ? 'PAGADA' : 'PENDIENTE';
    const statusColor = b.status === 'pagada' ? '#10b981' : '#f59e0b';

    const html = `<!DOCTYPE html><html><head><title>Factura ${b.invoiceNumber}</title>
      <style>
        body { font-family: 'Segoe UI', sans-serif; padding: 40px; color: #334155; }
        .header { display: flex; justify-content: space-between; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; }
        .logo { font-size: 24px; font-weight: bold; color: #4a90d9; }
        .invoice-title { font-size: 28px; font-weight: bold; color: #4a90d9; text-align: right; }
        .invoice-num { font-family: monospace; font-size: 18px; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
        .box { border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; }
        .label { font-size: 11px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; }
        .totals { text-align: right; margin-top: 30px; border-top: 2px solid #e2e8f0; padding-top: 20px; }
        .total-row { display: flex; justify-content: flex-end; gap: 40px; margin-bottom: 8px; }
        .grand-total { font-size: 22px; font-weight: bold; color: #4a90d9; }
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
  }

  goBack() {
    this.router.navigate(['/tickets', this.ticketId]);
  }
}
