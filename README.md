# 📚 Angular NgRx Book Management App

A simple but complete Angular application demonstrating **NgRx state management** with real-world patterns.

## 🚀 Features
- Add / Remove Books
- Global Store using NgRx
- Actions & Reducers
- Selecting state using selectors
- Effects for async operations
- Success / Failure action handling
- Service integration (simulated API)

## 🧠 Technologies Used
- Angular 17+
- NgRx Store
- NgRx Effects
- RxJS
- TypeScript

## 📁 Project Structure
src/app  
│── books/  
│   ├── book.actions.ts  
│   ├── book.reducer.ts  
│   ├── book.effects.ts  
│   ├── book.service.ts  
│── models/  
│   └── book.ts  
│── book-list/  
│   ├── book-list.ts  
│   ├── book-list.html  
│── app.routes.ts  
│── app.ts  
│── main.ts  

## 🏗 How It Works

### 1. Actions
```ts
export const AddBook = createAction('[Book] Add Book', props<{ id: string; title: string; author: string }>());
export const AddBookSuccess = createAction('[Book] Add Book Success', props<{ book: Book }>());
export const AddBookFailure = createAction('[Book] Add Book Failure', props<{ error: any }>());
export const RemoveBook = createAction('[Book] Remove Book', props<{ bookId: string }>());
2. Reducer
export const bookReducer = createReducer(
  initialState,
  on(AddBookSuccess, (state, { book }) => [...state, book]),
  on(RemoveBook, (state, { bookId }) => state.filter(b => b.id !== bookId))
);
3. effects
addBook$ = createEffect(() =>
  this.actions$.pipe(
    ofType(AddBook),
    mergeMap(action =>
      this.bookService.addBook(action).pipe(
        map(book => AddBookSuccess({ book })),
        catchError(error => of(AddBookFailure({ error })))
      )
    )
  )
);
4. services
addBook(book: Book) {
  return of(book); // simulate API
}
5. component
addBook(id: string, title: string, author: string) {
  this.store.dispatch(AddBook({ id, title, author }));
}
