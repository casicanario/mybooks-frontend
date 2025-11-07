import { Component, OnInit } from '@angular/core';
import { BookService } from '../shared/book.service';
import { UserService } from '../shared/user.service';
import { Book } from '../models/book.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-books',
  templateUrl: './books.component.html',
  styleUrls: ['./books.component.css']
})
export class BooksComponent implements OnInit {

  books: Book[] = [];
  user: any = null;

  constructor(
    private bookService: BookService, 
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // verificar si el usuario esta logueado
    if (!this.userService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.user = this.userService.getUser();
    this.cargarLibros();
  }

  // cargar libros del usuario
  cargarLibros() {
    if (this.user && this.user.id_user) {
      this.bookService.getBooks(this.user.id_user).subscribe(
        response => {
          this.books = response;
        },
        error => {
          console.log('Error cargando libros:', error);
          alert('Error al cargar los libros');
        }
      );
    }
  }

  // eliminar libro
  eliminarLibro(id_book: number) {
    if (confirm('¿Estas seguro de eliminar este libro?')) {
      this.bookService.deleteBook(id_book, this.user.id_user).subscribe(
        response => {
          alert('Libro eliminado correctamente');
          this.cargarLibros(); // recargar la lista
        },
        error => {
          console.log('Error:', error);
          alert('Error al eliminar el libro');
        }
      );
    }
  }

  // ir a editar libro
  editarLibro(id_book: number) {
    this.router.navigate(['/edit-book', id_book]);
  }

  // ir a añadir libro
  anadirLibro() {
    this.router.navigate(['/add-books']);
  }

}