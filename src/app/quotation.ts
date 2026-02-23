import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { Tag } from 'primeng/tag';
import { QuotationService } from './quotation.service';
import { TicketService } from './ticket.service';
import { Quotation as QuotationModel, QuotationItem } from './models';

@Component({
  selector: 'app-quotation',
  imports: [
    FormsModule,
    CurrencyPipe,
    TitleCasePipe,
    TableModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    Tag,
  ],
  templateUrl: './quotation.html',
})
export class QuotationPage implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private quotationService = inject(QuotationService);
  private ticketService = inject(TicketService);

  ticketId = '';
  existingQuotation: QuotationModel | null = null;
  items: QuotationItem[] = [{ description: '', quantity: 1, unitPrice: 0, total: 0 }];
  subtotal = 0;
  tax = 0;
  total = 0;

  ngOnInit() {
    this.ticketId = this.route.snapshot.paramMap.get('ticketId')!;
    this.quotationService.getByTicketId(this.ticketId).subscribe((quotations) => {
      if (quotations.length > 0) {
        this.existingQuotation = quotations[0];
      }
    });
  }

  addItem() {
    this.items.push({ description: '', quantity: 1, unitPrice: 0, total: 0 });
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
    this.recalculate();
  }

  recalculate() {
    this.subtotal = this.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    this.tax = Math.round(this.subtotal * 0.16 * 100) / 100;
    this.total = this.subtotal + this.tax;
  }

  onSubmit() {
    const finalItems = this.items.map((item) => ({
      ...item,
      total: item.quantity * item.unitPrice,
    }));

    this.recalculate();

    this.quotationService
      .create({
        ticketId: this.ticketId,
        diagnosisId: 0,
        items: finalItems,
        subtotal: this.subtotal,
        tax: this.tax,
        total: this.total,
        status: 'pendiente',
        createdAt: new Date().toISOString(),
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      })
      .subscribe((q) => {
        this.existingQuotation = q;
        this.ticketService
          .update(this.ticketId, { status: 'cotizacion', updatedAt: new Date().toISOString() })
          .subscribe();
      });
  }

  updateStatus(status: 'aprobada' | 'rechazada') {
    if (!this.existingQuotation) return;
    this.quotationService.update(this.existingQuotation.id, { status }).subscribe((q) => {
      this.existingQuotation = q;
      if (status === 'aprobada') {
        this.ticketService
          .update(this.ticketId, { status: 'en_servicio', updatedAt: new Date().toISOString() })
          .subscribe();
      }
    });
  }

  goBack() {
    this.router.navigate(['/tickets', this.ticketId]);
  }
}
