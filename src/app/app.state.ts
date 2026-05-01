import { Book } from './models/book';
export interface AppStateTs {
  readonly book: Book[];
}
