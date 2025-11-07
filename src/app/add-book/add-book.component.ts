import { Component, OnInit } from '@angular/core';
import { BookService } from '../shared/book.service';
import { UserService } from '../shared/user.service';
import { Book } from '../models/book.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent implements OnInit {

  // variables para el formulario
  title: string = '';
  author: string = '';
  type: 'Tapa blanda' | 'Tapa Dura' = 'Tapa blanda';
  price: number = 0;
  photo: string = '';
  
  user: any = null;

  constructor(
    private bookService: BookService,
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // verificar si esta logueado
    if (!this.userService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.user = this.userService.getUser();
  }

  // metodo para añadir libro
  anadirLibro() {
    // validar campos
    if (!this.title || !this.author || !this.price) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    if (this.price <= 0) {
      alert('El precio debe ser mayor a 0');
      return;
    }

    // crear objeto libro
    const nuevoLibro: Book = {
      id_user: this.user.id_user,
      title: this.title,
      author: this.author,
      type: this.type,
      price: this.price,
      photo: this.photo || undefined
    };

    // llamar al servicio
    this.bookService.addBook(nuevoLibro).subscribe(
      response => {
        alert('Libro anadido correctamente');
        this.router.navigate(['/books']);
      },
      error => {
        console.log('Error:', error);
        alert('Error al anadir el libro: ' + error.error.error);
      }
    );
  }

  // cancelar y volver
  cancelar() {
    this.router.navigate(['/books']);
  }

}