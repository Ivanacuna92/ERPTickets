import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TextareaModule } from 'primeng/textarea';
import { RatingModule } from 'primeng/rating';
import { CheckboxModule } from 'primeng/checkbox';
import { SurveyService } from './survey.service';
import { SurveyRecord } from './models';

@Component({
  selector: 'app-survey',
  imports: [FormsModule, ButtonModule, TextareaModule, RatingModule, CheckboxModule],
  templateUrl: './survey.html',
})
export class Survey implements OnInit {
  private route = inject(ActivatedRoute);
  private surveyService = inject(SurveyService);

  ticketId = '';
  existingSurvey: SurveyRecord | null = null;
  submitted = false;

  formRatings = [
    { key: 'overall', label: 'Calificacion General', value: 0 },
    { key: 'timeliness', label: 'Puntualidad', value: 0 },
    { key: 'quality', label: 'Calidad del Servicio', value: 0 },
    { key: 'communication', label: 'Comunicacion', value: 0 },
  ];

  comments = '';
  wouldRecommend = true;

  ngOnInit() {
    this.ticketId = this.route.snapshot.paramMap.get('ticketId')!;
    this.surveyService.getByTicketId(this.ticketId).subscribe((surveys) => {
      if (surveys.length > 0) {
        this.existingSurvey = surveys[0];
      }
    });
  }

  onSubmit() {
    this.surveyService
      .create({
        ticketId: this.ticketId,
        clientId: 5,
        overallRating: this.formRatings[0].value,
        timelinessRating: this.formRatings[1].value,
        qualityRating: this.formRatings[2].value,
        communicationRating: this.formRatings[3].value,
        comments: this.comments,
        wouldRecommend: this.wouldRecommend,
        submittedAt: new Date().toISOString(),
      })
      .subscribe(() => {
        this.submitted = true;
      });
  }
}
