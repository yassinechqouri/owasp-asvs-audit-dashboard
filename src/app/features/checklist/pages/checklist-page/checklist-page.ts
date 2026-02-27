import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ChecklistService } from '../../services/checklist.service';
import { AiService } from '../../services/ai.service';
import { Category, Requirement } from '../../models/checklist.model';

@Component({
  selector: 'app-checklist-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checklist-page.html',
  styleUrls: ['./checklist-page.css'],  // 🔥 THIS MUST EXIST
})
export class ChecklistPageComponent implements OnInit {

  categories: Category[] = [];
  currentIndex = 0;
  score = 0;

  // =========================
  // LEVEL FILTER
  // =========================
  selectedLevel: string | null = null;

  // =========================
  // AI
  // =========================
  aiResponse: string = '';
  loading = false;

  constructor(
    private checklistService: ChecklistService,
    private aiService: AiService
  ) {}

  ngOnInit(): void {
    this.checklistService.loadChecklist().subscribe((data: Category[]) => {
      this.categories = data;
      this.updateScore();
    });
  }

  // =========================
  // NAVIGATION
  // =========================

  get currentCategory(): Category | null {
    return this.categories.length > 0
      ? this.categories[this.currentIndex]
      : null;
  }

  nextCategory(): void {
    if (this.currentIndex < this.categories.length - 1) {
      this.currentIndex++;
    }
  }

  previousCategory(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  // =========================
  // LEVEL FILTER
  // =========================

  setLevel(level: string | null): void {
    this.selectedLevel = level;
  }

  // =========================
  // GLOBAL SCORE
  // =========================

  updateScore(): void {
    const allControls = this.categories.flatMap(c => c.requirements);
    const selectedControls = allControls.filter(c => c.selected);

    this.score = allControls.length === 0
      ? 0
      : Math.round((selectedControls.length / allControls.length) * 100);
  }

  // =========================
  // SCORE PER LEVEL
  // =========================

  getScoreByLevel(level: string): number {

    const all = this.categories
      .flatMap(category => category.requirements)
      .filter(req => req.level === level);

    const selected = all.filter(req => req.selected);

    return all.length === 0
      ? 0
      : Math.round((selected.length / all.length) * 100);
  }

  // =========================
  // MISSING CONTROLS
  // =========================

  getMissingRequirements(): Requirement[] {
    return this.categories
      .flatMap(category => category.requirements)
      .filter(req =>
        !req.selected &&
        (this.selectedLevel === null || req.level === this.selectedLevel)
      );
  }

  // =========================
  // AI ANALYSIS
  // =========================

  analyzeWithAI(): void {

    const missing = this.getMissingRequirements();

    if (missing.length === 0) {
      alert('No missing controls 🎉');
      return;
    }

    const allControls = this.categories.flatMap(c => c.requirements);
    const implemented = allControls.filter(c => c.selected);

    // ✅ FULL STRUCTURED AUDIT PAYLOAD
    const payload = {
      audit_information: {
        audit_date: new Date().toISOString(),
        total_controls: allControls.length,
        global_score_percentage: this.score,
        selected_level_filter: this.selectedLevel ?? 'ALL'
      },
      summary: {
        implemented_controls: implemented.length,
        missing_controls_count: missing.length
      },
      missing_controls: missing.map(control => ({
        id: control.id,
        description: control.description,
        level: control.level
      }))
    };

    this.loading = true;
    this.aiResponse = '';

    this.aiService.generateRecommendations(payload)
      .subscribe({
        next: (response: any) => {
          this.aiResponse =
            response.candidates?.[0]?.content?.parts?.[0]?.text || 'No response';
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.aiResponse = 'Error while calling AI service.';
          this.loading = false;
        }
      });
  }
}