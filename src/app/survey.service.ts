import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { SurveyRecord } from './models';
import { environment } from './environment';

@Injectable({ providedIn: 'root' })
export class SurveyService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/surveys`;

  getByTicketId(ticketId: string) {
    return this.http.get<SurveyRecord[]>(this.api).pipe(
      map((all) => all.filter((r) => String(r.ticketId) === ticketId))
    );
  }

  create(survey: Partial<SurveyRecord>) {
    return this.http.post<SurveyRecord>(this.api, survey);
  }
}
