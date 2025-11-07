import { Component } from '@angular/core';
import { UserService } from '../shared/user.service';
import { User } from '../models/user.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  // variables para el formulario
  name: string = '';
  last_name: string = '';
  email: string = '';
  password: string = '';
  password2: string = '';
  photo: string = '';

  constructor(private userService: UserService, private router: Router) { }

  // metodo para registrar
  registrarse() {
    // verificar que las contraseñas coincidan
    if (this.password !== this.password2) {
      alert('Las contraseñas no coinciden');
      return;
    }

    // crear objeto usuario
    const nuevoUsuario: User = {
      name: this.name,
      last_name: this.last_name,
      email: this.email,
      password: this.password,
      photo: this.photo
    };

    // llamar al servicio
    this.userService.register(nuevoUsuario).subscribe(
      response => {
        console.log('Usuario registrado:', response);
        alert('Usuario registrado correctamente');
        this.router.navigate(['/login']);
      },
      error => {
        console.log('Error:', error);
        alert('Error al registrar usuario: ' + error.error.error);
      }
    );
  }

}