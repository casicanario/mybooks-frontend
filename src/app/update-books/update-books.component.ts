import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookService } from '../shared/book.service';
import { UserService } from '../shared/user.service';
import { Book } from '../models/book.model';

@Component({
  selector: 'app-update-books',
  templateUrl: './update-books.component.html',
  styleUrls: ['./update-books.component.css']
})
export class UpdateBooksComponent implements OnInit {

  books: Book[] = [];
  editingBook: Book | null = null;
  isEditMode: boolean = false;

  constructor(
    private bookService: BookService,
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Verificar si el usuario está logueado
    if (!this.userService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.cargarLibros();
  }

  cargarLibros(): void {
    const user = this.userService.getUser();
    if (user?.id_user) {
      this.bookService.getBooks(user.id_user).subscribe({
        next: (books) => {
          this.books = books;
        },
        error: (error) => {
          console.error('Error al cargar libros:', error);
        }
      });
    }
  }

  editarLibro(book: Book): void {
    this.editingBook = { ...book };
    this.isEditMode = true;
  }

  cancelarEdicion(): void {
    this.editingBook = null;
    this.isEditMode = false;
  }

  guardarCambios(): void {
    if (!this.editingBook) return;

    if (!this.editingBook.title || !this.editingBook.type || !this.editingBook.author || !this.editingBook.price) {
      alert('Por favor, completa todos los campos requeridos');
      return;
    }

    if (this.editingBook.id_book) {
      this.bookService.updateBook(this.editingBook.id_book, this.editingBook).subscribe({
        next: (response) => {
          console.log('Libro actualizado:', response);
          this.cargarLibros();
          this.cancelarEdicion();
          alert('Libro actualizado correctamente');
        },
        error: (error) => {
          console.error('Error al actualizar libro:', error);
          alert('Error al actualizar el libro: ' + (error.error?.error || 'Error desconocido'));
        }
      });
    }
  }

  eliminarLibro(bookId: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar este libro?')) {
      const user = this.userService.getUser();
      if (user?.id_user) {
        this.bookService.deleteBook(bookId, user.id_user).subscribe({
          next: (response) => {
            console.log('Libro eliminado:', response);
            this.cargarLibros();
            alert('Libro eliminado correctamente');
          },
          error: (error) => {
            console.error('Error al eliminar libro:', error);
            alert('Error al eliminar el libro: ' + (error.error?.error || 'Error desconocido'));
          }
        });
      }
    }
  }
}
