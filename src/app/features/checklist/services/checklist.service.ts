import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChecklistService {

  private jsonUrl = 'asvs.json';

  constructor(private http: HttpClient) {}

  loadChecklist(): Observable<any[]> {
    return this.http.get<any>(this.jsonUrl).pipe(
      map(data => {

        const categories: any[] = [];

        Object.keys(data).forEach(key => {

          // Make sure the value is really an array
          if (Array.isArray(data[key])) {

            const requirements = data[key].map((item: any) => ({
              id: item['#'],
              description: item['Verification Requirement'],
              level: item['ASVS Level'],
              selected: false
            }));

            categories.push({
              name: key,
              requirements: requirements
            });
          }

        });

        return categories;
      })
    );
  }

  calculateScore(categories: any[]): number {
    let total = 0;
    let checked = 0;

    categories.forEach(category => {
      category.requirements.forEach((req: any) => {
        total++;
        if (req.selected) {
          checked++;
        }
      });
    });

    if (total === 0) return 0;

    return Math.round((checked / total) * 100);
  }
}