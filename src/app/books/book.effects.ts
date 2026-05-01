import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as bookActions from './book.actions';
import { BookService } from './book';
import { of } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';

@Injectable()
export class BookEffects {
  private actions$ = inject(Actions); // ✅ FIX
  private bookService = inject(BookService); // ✅ FIX

  addBook$ = createEffect(() =>
    this.actions$.pipe(
      ofType(bookActions.AddBook),
      mergeMap((action) =>
        this.bookService.addBook(action).pipe(
          map((book) => bookActions.AddBookSucess(book)),
          catchError((error) => of(bookActions.AddBookFailure({ error }))),
        ),
      ),
    ),
  );
}
