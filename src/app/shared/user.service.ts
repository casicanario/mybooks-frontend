import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private url: string = 'http://localhost:3000/api/users';
  private logeado: boolean = false;
  public user: User | null = null;

  constructor(private http: HttpClient) { }

  // metodo para registrar usuario
  register(userData: User): Observable<any> {
    return this.http.post(this.url + '/register', userData);
  }

  // metodo para hacer login
  login(email: string, password: string): Observable<any> {
    const loginData = {
      email: email,
      password: password
    };
    return this.http.post(this.url + '/login', loginData);
  }

  // verificar si el usuario esta logueado
  isLoggedIn(): boolean {
    return this.logeado;
  }

  // metodo para iniciar sesion
  iniciarSesion(userData: User) {
    this.logeado = true;
    this.user = userData;
  }

  // metodo para cerrar sesion
  logout() {
    this.logeado = false;
    this.user = null;
  }

  // obtener datos del usuario logueado
  getUser(): User | null {
    return this.user;
  }

  // metodo para editar usuario
  edit(usuario: any): Observable<any> {
    return this.http.put(this.url.replace('/users', '') + '/usuarios', usuario);
  }
}