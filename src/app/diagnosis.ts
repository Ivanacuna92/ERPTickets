import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TextareaModule } from 'primeng/textarea';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';
import { DiagnosisService } from './diagnosis.service';
import { TicketService } from './ticket.service';
import { DiagnosisRecord } from './models';

@Component({
  selector: 'app-diagnosis',
  imports: [FormsModule, ButtonModule, TextareaModule, InputNumberModule, CheckboxModule],
  templateUrl: './diagnosis.html',
})
export class Diagnosis implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private diagnosisService = inject(DiagnosisService);
  private ticketService = inject(TicketService);

  ticketId = '';
  existingDiagnosis: DiagnosisRecord | null = null;

  form = {
    findings: '',
    recommendation: '',
    estimatedHours: 0,
    requiresQuotation: false,
  };

  ngOnInit() {
    this.ticketId = this.route.snapshot.paramMap.get('ticketId')!;
    this.diagnosisService.getByTicketId(this.ticketId).subscribe((diagnoses) => {
      if (diagnoses.length > 0) {
        this.existingDiagnosis = diagnoses[0];
      }
    });
  }

  onSubmit() {
    this.diagnosisService
      .create({
        ticketId: this.ticketId as unknown as number,
        technicianId: 2,
        findings: this.form.findings,
        recommendation: this.form.recommendation,
        requiresQuotation: this.form.requiresQuotation,
        estimatedHours: this.form.estimatedHours,
        createdAt: new Date().toISOString(),
        photos: [],
      })
      .subscribe(() => {
        const newStatus = this.form.requiresQuotation ? 'cotizacion' : 'diagnostico';
        this.ticketService
          .update(this.ticketId, { status: newStatus, updatedAt: new Date().toISOString() })
          .subscribe(() => {
            this.router.navigate(['/tickets', this.ticketId]);
          });
      });
  }

  goBack() {
    this.router.navigate(['/tickets', this.ticketId]);
  }
}
