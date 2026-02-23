import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { Tag } from 'primeng/tag';
import { User, Ticket } from './models';
import { environment } from './environment';

@Component({
  selector: 'app-technicians',
  imports: [FormsModule, TableModule, ButtonModule, InputTextModule, DialogModule, Tag],
  templateUrl: './technicians.html',
})
export class Technicians implements OnInit {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/users`;

  technicians: User[] = [];
  tickets: Ticket[] = [];
  dialogVisible = false;
  editing = false;
  editingId: string | null = null;

  form = { name: '', email: '', avatar: '' };

  ngOnInit() {
    this.load();
    this.http.get<Ticket[]>(`${environment.apiUrl}/tickets`).subscribe((t) => (this.tickets = t));
  }

  load() {
    this.http.get<User[]>(`${this.api}?role=technician`).subscribe((techs) => {
      this.technicians = techs;
    });
  }

  getTicketCount(techId: string): number {
    return this.tickets.filter((t) => t.technicianId === techId).length;
  }

  openNew() {
    this.form = { name: '', email: '', avatar: '' };
    this.editing = false;
    this.editingId = null;
    this.dialogVisible = true;
  }

  openEdit(tech: User) {
    this.form = { name: tech.name, email: tech.email, avatar: tech.avatar };
    this.editing = true;
    this.editingId = tech.id;
    this.dialogVisible = true;
  }

  save() {
    const payload = {
      name: this.form.name,
      email: this.form.email,
      avatar: this.form.avatar || this.form.name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2),
      role: 'technician' as const,
    };

    if (this.editing && this.editingId) {
      this.http.patch<User>(`${this.api}/${this.editingId}`, payload).subscribe(() => {
        this.dialogVisible = false;
        this.load();
      });
    } else {
      this.http.post<User>(this.api, payload).subscribe(() => {
        this.dialogVisible = false;
        this.load();
      });
    }
  }

  deleteTech(tech: User) {
    this.http.delete(`${this.api}/${tech.id}`).subscribe(() => {
      this.load();
    });
  }
}
