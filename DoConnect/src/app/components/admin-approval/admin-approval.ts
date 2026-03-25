import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as signalR from '@microsoft/signalr';
import { QuestionService } from '../../services/question';
import { AnswerService } from '../../services/answer';
import { Question } from '../../models/question.model';
import { Answer } from '../../models/answer.model';

@Component({
  selector: 'app-admin-approval',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-approval.html',
  styleUrls: ['./admin-approval.css']
})
export class AdminApprovalComponent implements OnInit, OnDestroy {
  pendingQuestions: Question[] = [];
  pendingAnswers: Answer[] = [];
  notifications: string[] = [];
  private hubConnection!: signalR.HubConnection;

  constructor(
    private questionService: QuestionService,
    private answerService: AnswerService
  ) {}

  ngOnInit(): void {
    this.loadPending();
    this.startSignalR();
  }

  loadPending(): void {
    this.questionService.getPending().subscribe(q => (this.pendingQuestions = q));
    this.answerService.getPending().subscribe(a => (this.pendingAnswers = a));
  }

  startSignalR(): void {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('http://localhost:5000/notificationHub')
      .withAutomaticReconnect()
      .build();

    this.hubConnection.on('NewQuestion', (msg: string) => {
      this.notifications.push(msg);
      this.questionService.getPending().subscribe(q => (this.pendingQuestions = q));
    });

    this.hubConnection.on('NewAnswer', (msg: string) => {
      this.notifications.push(msg);
      this.answerService.getPending().subscribe(a => (this.pendingAnswers = a));
    });

    this.hubConnection.start().catch(err => console.error('SignalR error:', err));
  }

  approveQuestion(id: number): void {
    this.questionService.approve(id).subscribe(() =>
      this.pendingQuestions = this.pendingQuestions.filter(q => q.questionId !== id));
  }
  rejectQuestion(id: number): void {
    this.questionService.reject(id).subscribe(() =>
      this.pendingQuestions = this.pendingQuestions.filter(q => q.questionId !== id));
  }
  deleteQuestion(id: number): void {
    this.questionService.delete(id).subscribe(() =>
      this.pendingQuestions = this.pendingQuestions.filter(q => q.questionId !== id));
  }
  approveAnswer(id: number): void {
    this.answerService.approve(id).subscribe(() =>
      this.pendingAnswers = this.pendingAnswers.filter(a => a.answerId !== id));
  }
  rejectAnswer(id: number): void {
    this.answerService.reject(id).subscribe(() =>
      this.pendingAnswers = this.pendingAnswers.filter(a => a.answerId !== id));
  }
  deleteAnswer(id: number): void {
    this.answerService.delete(id).subscribe(() =>
      this.pendingAnswers = this.pendingAnswers.filter(a => a.answerId !== id));
  }

  ngOnDestroy(): void {
    this.hubConnection?.stop();
  }
}