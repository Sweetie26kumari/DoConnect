import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { QuestionService } from '../../services/question';
import { AnswerService } from '../../services/answer';
import { AuthService } from '../../services/auth';
import { Question } from '../../models/question.model';
import { Answer } from '../../models/answer.model';

@Component({
  selector: 'app-answer-question',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './answer-question.html',
  styleUrls: ['./answer-question.css']
})
export class AnswerQuestionComponent implements OnInit {
  question: Question | null = null;
  answers: Answer[] = [];
  answerText = '';
  files: File[] = [];
  loading = true;
  submitting = false;
  answerError = '';
  answerSuccess = '';
  isLoggedIn = false;

  constructor(
    private route: ActivatedRoute,
    private questionService: QuestionService,
    private answerService: AnswerService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.isLoggedIn = this.auth.isLoggedIn();
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.questionService.getById(id).subscribe({
      next: (q) => { this.question = q; this.loading = false; },
      error: () => (this.loading = false)
    });
    this.answerService.getByQuestion(id).subscribe({
      next: (a) => (this.answers = a)
    });
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) this.files = Array.from(input.files);
  }

  submitAnswer(): void {
    this.submitting = true;
    const formData = new FormData();
    formData.append('answerText', this.answerText);
    formData.append('questionId', this.question!.questionId.toString());
    this.files.forEach(f => formData.append('images', f));

    this.answerService.create(formData).subscribe({
      next: () => {
        this.answerSuccess = 'Answer submitted! Awaiting admin approval.';
        this.answerText = '';
        this.files = [];
        this.submitting = false;
      },
      error: () => { this.answerError = 'Failed to submit answer.'; this.submitting = false; }
    });
  }
}