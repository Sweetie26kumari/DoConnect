import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { QuestionService } from '../../services/question';

@Component({
  selector: 'app-ask-question',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './ask-question.html',
  styleUrls: ['./ask-question.css']
})
export class AskQuestionComponent {
  title = '';
  text = '';
  files: File[] = [];
  error = '';
  success = '';
  submitting = false;

  constructor(private questionService: QuestionService, private router: Router) {}

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) this.files = Array.from(input.files);
  }

  onSubmit(): void {
    this.submitting = true;
    const formData = new FormData();
    formData.append('questionTitle', this.title);
    formData.append('questionText', this.text);
    this.files.forEach(f => formData.append('images', f));

    this.questionService.create(formData).subscribe({
      next: () => {
        this.success = 'Question submitted! Awaiting admin approval.';
        this.submitting = false;
        setTimeout(() => this.router.navigate(['/questions']), 2000);
      },
      error: () => { this.error = 'Failed to submit.'; this.submitting = false; }
    });
  }
}