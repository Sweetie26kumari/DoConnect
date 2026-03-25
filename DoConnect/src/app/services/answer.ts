import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Answer } from '../models/answer.model';

@Injectable({ providedIn: 'root' })
export class AnswerService {
  private baseUrl = 'http://localhost:5000/api/answer';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${localStorage.getItem('token')}` });
  }

  getByQuestion(questionId: number): Observable<Answer[]> {
    return this.http.get<Answer[]>(`${this.baseUrl}/question/${questionId}`);
  }

  getPending(): Observable<Answer[]> {
    return this.http.get<Answer[]>(`${this.baseUrl}/pending`, { headers: this.getHeaders() });
  }

  create(formData: FormData): Observable<any> {
    return this.http.post(this.baseUrl, formData, { headers: this.getHeaders() });
  }

  approve(id: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}/approve`, {}, { headers: this.getHeaders() });
  }

  reject(id: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}/reject`, {}, { headers: this.getHeaders() });
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}