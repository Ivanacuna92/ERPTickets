import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { BillingRecord } from './models';
import { environment } from './environment';

@Injectable({ providedIn: 'root' })
export class BillingService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/billing`;

  getByTicketId(ticketId: string) {
    return this.http.get<BillingRecord[]>(this.api).pipe(
      map((all) => all.filter((r) => String(r.ticketId) === ticketId))
    );
  }

  create(billing: Partial<BillingRecord>) {
    return this.http.post<BillingRecord>(this.api, billing);
  }

  update(id: string, data: Partial<BillingRecord>) {
    return this.http.patch<BillingRecord>(`${this.api}/${id}`, data);
  }
}
