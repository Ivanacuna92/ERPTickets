import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from './models';
import { environment } from './environment';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/users`;

  getAll() {
    return this.http.get<User[]>(this.api);
  }

  getByRole(role: string) {
    return this.http.get<User[]>(`${this.api}?role=${role}`);
  }

  getById(id: string) {
    return this.http.get<User>(`${this.api}/${id}`);
  }
}
