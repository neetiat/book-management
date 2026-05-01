import { createAction, props } from '@ngrx/store';
import { Book } from '../models/book';

export const AddBook = createAction('[Book] Add Book', props<Book>());
export const AddBookSucess = createAction('[Book] Add Book succesfully', props<Book>());
export const AddBookFailure = createAction('[Book] Add Book failure', props<{ error: any }>());
export const RemoveBook = createAction('[Book] Remove Book', props<{ bookId: string }>());
