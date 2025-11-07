import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private url: string = 'http://localhost:3000/api/books';

  constructor(private http: HttpClient) { }

  // obtener todos los libros de un usuario
  getBooks(id_user: number): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.url}?id_user=${id_user}`);
  }

  // obtener un libro especifico
  getBook(id_book: number, id_user: number): Observable<Book> {
    return this.http.get<Book>(`${this.url}/${id_book}?id_user=${id_user}`);
  }

  // crear un nuevo libro
  addBook(book: Book): Observable<any> {
    return this.http.post(this.url, book);
  }

  // actualizar un libro
  updateBook(id_book: number, book: Book): Observable<any> {
    return this.http.put(`${this.url}/${id_book}`, book);
  }

  // eliminar un libro
  deleteBook(id_book: number, id_user: number): Observable<any> {
    const body = { id_user: id_user };
    return this.http.delete(`${this.url}/${id_book}`, { body });
  }
}