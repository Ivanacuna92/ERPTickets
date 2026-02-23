import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { DiagnosisRecord } from './models';
import { environment } from './environment';

@Injectable({ providedIn: 'root' })
export class DiagnosisService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/diagnoses`;

  getByTicketId(ticketId: string) {
    return this.http.get<DiagnosisRecord[]>(this.api).pipe(
      map((all) => all.filter((r) => String(r.ticketId) === ticketId))
    );
  }

  create(diagnosis: Partial<DiagnosisRecord>) {
    return this.http.post<DiagnosisRecord>(this.api, diagnosis);
  }
}
