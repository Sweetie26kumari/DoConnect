import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { QuestionService } from '../../../core/services/question.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-ask-question',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './ask-question.component.html',
  styleUrls: ['./ask-question.component.scss']
})
export class AskQuestionComponent {

  private fb = inject(FormBuilder);
  private service = inject(QuestionService);
  private router = inject(Router);

  form = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required]
  });

  submit() {
    if (this.form.invalid) return;

    this.service.create(this.form.value).subscribe({
      next: () => {
        alert('Question submitted (waiting for approval)');
        this.router.navigate(['/']);
      },
      error: () => alert('Error submitting question')
    });
  }
}