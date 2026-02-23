import { Component, input } from '@angular/core';
import { Tag } from 'primeng/tag';

@Component({
  selector: 'app-status-badge',
  imports: [Tag],
  template: `
    <p-tag [value]="label()" [severity]="severity()" [rounded]="true" />
  `,
})
export class StatusBadge {
  status = input.required<string>();

  label() {
    const map: Record<string, string> = {
      abierto: 'Abierto',
      asignado: 'Asignado',
      en_coordinacion: 'En Coordinacion',
      diagnostico: 'Diagnostico',
      cotizacion: 'Cotizacion',
      en_servicio: 'En Servicio',
      firmado: 'Firmado',
      facturado: 'Facturado',
      encuesta: 'Encuesta',
      completado: 'Completado',
    };
    return map[this.status()] || this.status();
  }

  severity(): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast' | undefined {
    const map: Record<string, 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast'> = {
      abierto: 'danger',
      asignado: 'info',
      en_coordinacion: 'info',
      diagnostico: 'warn',
      cotizacion: 'warn',
      en_servicio: 'info',
      firmado: 'success',
      facturado: 'success',
      encuesta: 'secondary',
      completado: 'success',
    };
    return map[this.status()] || 'secondary';
  }
}
