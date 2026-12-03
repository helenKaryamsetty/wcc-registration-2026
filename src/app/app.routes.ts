import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/registration/registration-page/registration-page.component').then(
        (m) => m.RegistrationPageComponent,
      ),
  },
  { path: '**', redirectTo: '' },
];
