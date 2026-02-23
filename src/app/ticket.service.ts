import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Ticket } from './models';
import { environment } from './environment';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/tickets`;

  getAll() {
    return this.http.get<Ticket[]>(this.api);
  }

  getById(id: string) {
    return this.http.get<Ticket>(`${this.api}/${id}`);
  }

  create(ticket: Partial<Ticket>) {
    return this.http.post<Ticket>(this.api, ticket);
  }

  update(id: string, ticket: Partial<Ticket>) {
    return this.http.patch<Ticket>(`${this.api}/${id}`, ticket);
  }
}
