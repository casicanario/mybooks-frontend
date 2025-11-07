import { Component } from '@angular/core';
import { UserService } from '../shared/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  // variables del formulario
  email: string = '';
  password: string = '';

  constructor(private userService: UserService, private router: Router) { }

  // metodo para hacer login
  iniciarSesion() {
    
    if (!this.email || !this.password) {
      alert('Por favor completa todos los campos');
      return;
    }

    this.userService.login(this.email, this.password).subscribe(
      response => {
        console.log('Login exitoso:', response);
        
        // actualizar el servicio con los datos del usuario
        this.userService.iniciarSesion(response.user);
        
        alert('Bienvenido ' + response.user.name);
        // redirigir a la pagina de libros
        this.router.navigate(['/books']);
      },
      error => {
        console.log('Error en login:', error);
        alert('Error: ' + error.error.error);
      }
    );
  }

}