import { Component, inject, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { Tag } from 'primeng/tag';
import { ServiceOrderService } from './service-order.service';
import { TicketService } from './ticket.service';
import { ServiceOrder as ServiceOrderModel, ServiceActivity } from './models';

@Component({
  selector: 'app-service-order',
  imports: [
    FormsModule,
    TitleCasePipe,
    TableModule,
    ButtonModule,
    InputTextModule,
    TextareaModule,
    SelectModule,
    Tag,
  ],
  templateUrl: './service-order.html',
})
export class ServiceOrder implements OnInit, AfterViewInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private serviceOrderService = inject(ServiceOrderService);
  private ticketService = inject(TicketService);

  @ViewChild('signatureCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  ticketId = '';
  existingOrder: ServiceOrderModel | null = null;

  activities: ServiceActivity[] = [{ description: '', type: 'servicio', hours: 0 }];
  signerName = '';
  signerPosition = '';
  notes = '';

  activityTypes = [
    { label: 'Servicio', value: 'servicio' },
    { label: 'Capacitacion', value: 'capacitacion' },
    { label: 'Instalacion', value: 'instalacion' },
    { label: 'Puesta en Marcha', value: 'puesta_en_marcha' },
  ];

  private ctx: CanvasRenderingContext2D | null = null;
  private drawing = false;

  ngOnInit() {
    this.ticketId = this.route.snapshot.paramMap.get('ticketId')!;
    this.serviceOrderService.getByTicketId(this.ticketId).subscribe((orders) => {
      if (orders.length > 0) {
        this.existingOrder = orders[0];
      }
    });
  }

  ngAfterViewInit() {
    if (this.canvasRef) {
      this.ctx = this.canvasRef.nativeElement.getContext('2d');
      if (this.ctx) {
        this.ctx.strokeStyle = '#334155';
        this.ctx.lineWidth = 2;
        this.ctx.lineCap = 'round';
      }
    }
  }

  private getCanvasCoords(event: MouseEvent) {
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  }

  startDrawing(event: MouseEvent) {
    if (!this.ctx) return;
    this.drawing = true;
    const { x, y } = this.getCanvasCoords(event);
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
  }

  draw(event: MouseEvent) {
    if (!this.drawing || !this.ctx) return;
    const { x, y } = this.getCanvasCoords(event);
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
  }

  stopDrawing() {
    this.drawing = false;
  }

  clearSignature() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvasRef.nativeElement.width, this.canvasRef.nativeElement.height);
  }

  addActivity() {
    this.activities.push({ description: '', type: 'servicio', hours: 0 });
  }

  removeActivity(index: number) {
    this.activities.splice(index, 1);
  }

  onSubmit() {
    this.serviceOrderService
      .create({
        ticketId: this.ticketId,
        technicianId: 2,
        activities: this.activities,
        clientSignature: 'signature_mock.png',
        clientSignerName: this.signerName,
        clientSignerPosition: this.signerPosition,
        evidencePhotos: [],
        notes: this.notes,
        completedAt: new Date().toISOString(),
      })
      .subscribe(() => {
        this.ticketService
          .update(this.ticketId, { status: 'firmado', updatedAt: new Date().toISOString() })
          .subscribe(() => {
            this.router.navigate(['/tickets', this.ticketId]);
          });
      });
  }

  goBack() {
    this.router.navigate(['/tickets', this.ticketId]);
  }
}
