import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  private http = inject(HttpClient);

  private baseUrl = 'https://localhost:7194/api';

  get(url: string) {
    return this.http.get(`${this.baseUrl}/${url}`);
  }

  post(url: string, data: any) {
    return this.http.post(`${this.baseUrl}/${url}`, data);
  }

  put(url: string, data: any) {
    return this.http.put(`${this.baseUrl}/${url}`, data);
  }

  delete(url: string) {
    return this.http.delete(`${this.baseUrl}/${url}`);
  }
}