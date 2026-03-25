import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { QuestionListComponent } from './components/question-list/question-list';
import { AskQuestionComponent } from './components/ask-question/ask-question';
import { AnswerQuestionComponent } from './components/answer-question/answer-question';
import { AdminApprovalComponent } from './components/admin-approval/admin-approval';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/questions', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'questions', component: QuestionListComponent },
  { path: 'ask', component: AskQuestionComponent, canActivate: [AuthGuard] },
  { path: 'question/:id', component: AnswerQuestionComponent },
  {
    path: 'admin',
    component: AdminApprovalComponent,
    canActivate: [AuthGuard],
    data: { role: 'Admin' }
  },
  { path: '**', redirectTo: '/questions' }
];