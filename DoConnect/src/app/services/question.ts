import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Question } from '../models/question.model';

@Injectable({ providedIn: 'root' })
export class QuestionService {
  private baseUrl = 'http://localhost:5000/api/question';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${localStorage.getItem('token')}` });
  }

  getAll(search?: string): Observable<Question[]> {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    return this.http.get<Question[]>(this.baseUrl, { params });
  }

  getById(id: number): Observable<Question> {
    return this.http.get<Question>(`${this.baseUrl}/${id}`);
  }

  getPending(): Observable<Question[]> {
    return this.http.get<Question[]>(`${this.baseUrl}/pending`, { headers: this.getHeaders() });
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