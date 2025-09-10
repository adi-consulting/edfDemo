import { Routes } from '@angular/router';
import { RequestsComponent } from './requests/requests.component';

export const routes: Routes = [
     {
    path: '',
    component: RequestsComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
