import { ApplicationConfig } from '@angular/core';

import {
  provideHttpClient
} from '@angular/common/http';

import {
  provideRouter
} from '@angular/router';

import {
  provideStore
} from '@ngrx/store';

import { routes } from './app.routes';

import { reductor } from './estado/reductor';

import { API } from './core/token';

export const appConfig: ApplicationConfig = {

  providers: [

    provideRouter(routes),

    provideHttpClient(),

    provideStore({
      items: reductor
    }),

    {
      provide: API,
      useValue: 'http://localhost:3000'
    }

  ]

};