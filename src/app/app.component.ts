import { Component } from '@angular/core';
import { UserService } from './shared/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Mybooks';

  constructor(private userService: UserService, private router: Router) { }

  // verificar si el usuario esta logueado
  isLoggedIn(): boolean {
    return this.userService.isLoggedIn();
  }

  // obtener nombre del usuario
  getUserName(): string {
    const user = this.userService.getUser();
    return user ? user.name : '';
  }

  // cerrar sesion
  logout() {
    this.userService.logout();
    this.router.navigate(['/login']);
  }
}
