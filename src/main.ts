import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { Route } from '@angular/router';
import { RequestsComponent } from './app/requests/requests.component';


bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
