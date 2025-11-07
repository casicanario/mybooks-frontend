# MyBooks Frontend - Aplicacion Angular

Frontend de la aplicacion MyBooks desarrollado con Angular, TypeScript y Bootstrap.

## Tecnologias Utilizadas

- **Angular 16** - Framework web progresivo
- **TypeScript** - Superset tipado de JavaScript
- **Bootstrap 5** - Framework CSS para diseno responsivo
- **RxJS** - Libreria para programacion reactiva
- **Angular Router** - Sistema de rutas de Angular
- **Angular Forms** - Formularios reactivos y template-driven

## Caracteristicas

- Interfaz de usuario moderna y responsiva
- Autenticacion de usuarios
- Gestion completa de biblioteca personal
- CRUD completo para libros
- Navegacion dinamica segun estado de autenticacion
- Diseno con glassmorphism y efectos visuales
- Formularios con validacion
- Integracion con API REST

## Instalacion

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd mybooks-frontend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar la API**
   - Asegurate de que el backend este ejecutandose en `http://localhost:3000`
   - Las URLs de la API estan configuradas en los servicios

4. **Iniciar el servidor de desarrollo**
   ```bash
   npm start
   # o
   ng serve
   ```

La aplicacion estara disponible en `http://localhost:4200`

## Estructura del Proyecto

```
src/
├── app/
│   ├── models/           # Interfaces y modelos TypeScript
│   │   ├── user.model.ts
│   │   └── book.model.ts
│   ├── shared/           # Servicios compartidos
│   │   ├── user.service.ts
│   │   └── book.service.ts
│   ├── login/            # Componente de login
│   ├── register/         # Componente de registro
│   ├── books/            # Componente listado de libros
│   ├── add-book/         # Componente anadir libro
│   ├── update-books/     # Componente actualizar libros
│   ├── profile/          # Componente perfil de usuario
│   ├── app-routing.module.ts  # Configuracion de rutas
│   └── app.module.ts     # Modulo principal
├── styles.css            # Estilos globales
└── index.html           # Pagina principal
```

## Componentes Principales

### Autenticacion
- **LoginComponent** - Inicio de sesion de usuarios
- **RegisterComponent** - Registro de nuevos usuarios

### Gestion de Libros
- **BooksComponent** - Visualizacion de biblioteca personal
- **AddBookComponent** - Anadir nuevos libros
- **UpdateBooksComponent** - Editar y eliminar libros

### Perfil
- **ProfileComponent** - Gestion de informacion personal

## Servicios

### UserService
- `register(userData)` - Registrar nuevo usuario
- `login(email, password)` - Iniciar sesion
- `edit(usuario)` - Actualizar informacion del usuario
- `isLoggedIn()` - Verificar estado de autenticacion
- `getUser()` - Obtener usuario actual

### BookService
- `getBooks(id_user)` - Obtener libros del usuario
- `addBook(book)` - Crear nuevo libro
- `updateBook(id, book)` - Actualizar libro
- `deleteBook(id, id_user)` - Eliminar libro

## Rutas Disponibles

- `/` - Redirecciona a home
- `/home` - Pagina de inicio/login
- `/login` - Inicio de sesion
- `/register` - Registro de usuario
- `/books` - Biblioteca personal (requiere autenticacion)
- `/add-books` - Anadir libros (requiere autenticacion)
- `/update-books` - Actualizar libros (requiere autenticacion)
- `/profile` - Perfil de usuario (requiere autenticacion)

## Diseno y Estilos

La aplicacion incluye:
- **Fondo con degradado** elegante azul-purpura
- **Efectos glassmorphism** en tarjetas y contenedores
- **Animaciones fade-in** suaves
- **Botones con efectos hover** modernos
- **Formularios estilizados** con focus effects
- **Diseno completamente responsivo**

## Comandos Disponibles

```bash
# Servidor de desarrollo
npm start

# Build para produccion
npm run build:prod

# Ejecutar tests
npm test

# Build y watch para desarrollo
npm run watch

# Generar componente
ng generate component nombre-componente

# Generar servicio
ng generate service nombre-servicio
```

## Integracion con Backend

La aplicacion se conecta con la API REST del backend:
- **Base URL**: `http://localhost:3000/api`
- **Autenticacion**: Gestion de sesion local
- **Comunicacion**: HTTP Client de Angular con Observables

## Funcionalidades de Usuario

1. **Registro e Inicio de Sesion**
   - Crear cuenta nueva
   - Autenticacion con email/contrasena
   - Gestion de sesion

2. **Gestion de Biblioteca**
   - Ver todos los libros personales
   - Anadir nuevos libros con foto
   - Editar informacion de libros
   - Eliminar libros con confirmacion

3. **Perfil de Usuario**
   - Ver informacion personal
   - Editar datos del perfil
   - Cambiar contrasena

## Configuracion de Desarrollo

Generado con [Angular CLI](https://github.com/angular/angular-cli) version 16.2.16.

### Servidor de desarrollo
`ng serve` - Navega a `http://localhost:4200/`

### Build
`ng build` - Los archivos se almacenan en el directorio `dist/`

### Tests
`ng test` - Ejecuta tests unitarios con [Karma](https://karma-runner.github.io)

## Contribucion

Este es un proyecto academico. Para contribuir:
1. Fork del proyecto
2. Crear una rama para tu feature
3. Commit de tus cambios
4. Push a la rama
5. Crear un Pull Request

## Licencia

Proyecto academico - Curso de Desarrollo Web
