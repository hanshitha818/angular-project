import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
  //bootstrapApplication(which App, which Config file)
  //bootstrapping using App component and appConfig
  //App- Component(Typescript, HTML, CSS, Spec.ts(for unit testing) files)
  //Every component has 4files