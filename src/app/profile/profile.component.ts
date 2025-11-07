import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../shared/user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  user: User | null = null;
  isEditMode: boolean = false;
  editUser: User = {
    name: '',
    last_name: '',
    email: '',
    password: '',
    photo: ''
  };

  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Verificar si el usuario está logueado
    if (!this.userService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    // Obtener datos del usuario
    this.user = this.userService.getUser();
    if (this.user) {
      this.editUser = { ...this.user };
    }
  }

  activarModoEdicion(): void {
    this.isEditMode = true;
  }

  cancelarEdicion(): void {
    this.isEditMode = false;
    // Restaurar datos originales
    if (this.user) {
      this.editUser = { ...this.user };
    }
  }

  guardarCambios(): void {
    if (!this.editUser.name || !this.editUser.last_name || !this.editUser.email) {
      alert('Por favor, completa todos los campos requeridos');
      return;
    }

    this.userService.edit(this.editUser).subscribe({
      next: (response) => {
        console.log('Usuario actualizado:', response);
        
        // Actualizar datos locales
        this.user = response.user;
        this.userService.iniciarSesion(response.user);
        
        this.isEditMode = false;
        alert('Perfil actualizado correctamente');
      },
      error: (error) => {
        console.error('Error al actualizar usuario:', error);
        alert('Error al actualizar el perfil: ' + (error.error?.error || 'Error desconocido'));
      }
    });
  }

  cerrarSesion(): void {
    this.userService.logout();
    this.router.navigate(['/login']);
  }
}
