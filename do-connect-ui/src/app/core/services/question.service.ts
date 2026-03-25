import { Injectable, inject } from '@angular/core';
import { HttpService } from './http.service';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {

  private http = inject(HttpService);

  getAll() {
    return this.http.get('question');
  }

  search(query: string) {
    return this.http.get('question/search');
  }

  create(data: any) {
    return this.http.post('question', data);
  }
}