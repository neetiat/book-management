import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { provideRouter } from '@angular/router';
import { App } from './app/app';
import { BookReducer } from './app/books/book.reducer';
import { routes } from './app/app.routes';
import { provideEffects } from '@ngrx/effects';
import { BookEffects } from './app/books/book.effects';

bootstrapApplication(App, {
  providers: [
    provideStore({ book: BookReducer }),
    provideRouter(routes),
    provideEffects([BookEffects]),
  ],
});
