import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AiService {

  private apiUrl =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

  constructor(private http: HttpClient) {}

  generateRecommendations(auditPayload: any): Observable<any> {

    const aiPrompt = `
You are a senior cybersecurity auditor.

Analyze the following OWASP ASVS audit JSON.

For each missing control:
1. Explain what must be implemented.
2. Provide technical implementation guidance.
3. Provide best practices.
4. Mention common mistakes to avoid.

Respond in structured markdown format.

Audit JSON:
${JSON.stringify(auditPayload, null, 2)}
`;

    return this.http.post(
      `${this.apiUrl}?key=${environment.googleApiKey}`,
      {
        contents: [
          {
            parts: [
              { text: aiPrompt }
            ]
          }
        ]
      }
    );
  }
}