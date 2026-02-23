import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { ServiceOrder } from './models';
import { environment } from './environment';

@Injectable({ providedIn: 'root' })
export class ServiceOrderService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/serviceOrders`;

  getByTicketId(ticketId: string) {
    return this.http.get<ServiceOrder[]>(this.api).pipe(
      map((all) => all.filter((r) => String(r.ticketId) === ticketId))
    );
  }

  create(order: Partial<ServiceOrder>) {
    return this.http.post<ServiceOrder>(this.api, order);
  }
}
