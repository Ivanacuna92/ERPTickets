import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { Quotation } from './models';
import { environment } from './environment';

@Injectable({ providedIn: 'root' })
export class QuotationService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/quotations`;

  getByTicketId(ticketId: string) {
    return this.http.get<Quotation[]>(this.api).pipe(
      map((all) => all.filter((r) => String(r.ticketId) === ticketId))
    );
  }

  create(quotation: Partial<Quotation>) {
    return this.http.post<Quotation>(this.api, quotation);
  }

  update(id: string, quotation: Partial<Quotation>) {
    return this.http.patch<Quotation>(`${this.api}/${id}`, quotation);
  }
}
