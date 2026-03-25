import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
  loadComponent: () =>
    import('./features/auth/question-list/question-list.component')
      .then(m => m.QuestionListComponent)
  },

  {
    path: 'auth/login',
    loadComponent: () =>
      import('./features/auth/login/login.component')
        .then(m => m.LoginComponent)
  },

  {
    path: 'auth/register',
    loadComponent: () =>
      import('./features/auth/register/register.component')
        .then(m => m.RegisterComponent)
  },
  {
  path: 'ask',
  loadComponent: () =>
    import('./features/question/ask-question/ask-question.component')
      .then(m => m.AskQuestionComponent)
}
];