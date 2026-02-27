import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AiService {

  private apiUrl = 'http://localhost:3000/analyze'; // your backend API

  constructor(private http: HttpClient) {}

  analyzeChecklist(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}