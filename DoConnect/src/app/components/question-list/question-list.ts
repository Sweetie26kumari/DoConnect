import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Question } from '../../models/question.model';
import { QuestionService } from '../../services/question';

@Component({
  selector: 'app-question-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './question-list.html',
  styleUrls: ['./question-list.css']
})
export class QuestionListComponent implements OnInit {
  questions: Question[] = [];
  searchQuery = '';
  loading = true;

  constructor(private questionService: QuestionService) {}

  ngOnInit(): void {
    this.loadQuestions();
  }

  loadQuestions(search?: string): void {
    this.loading = true;
    this.questionService.getAll(search).subscribe({
      next: (data) => { this.questions = data; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

  search(): void { this.loadQuestions(this.searchQuery); }
  clearSearch(): void { this.searchQuery = ''; this.loadQuestions(); }
}