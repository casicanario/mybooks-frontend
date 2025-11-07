# MyBooks Frontend - Aplicación Angular

Frontend de la aplicación MyBooks desarrollado con Angular, TypeScript y Bootstrap.

## 🚀 Tecnologías Utilizadas

- **Angular 16** - Framework web progresivo
- **TypeScript** - Superset tipado de JavaScript
- **Bootstrap 5** - Framework CSS para diseño responsivo
- **RxJS** - Librería para programación reactiva
- **Angular Router** - Sistema de rutas de Angular
- **Angular Forms** - Formularios reactivos y template-driven

## 📋 Características

- ✅ Interfaz de usuario moderna y responsiva
- ✅ Autenticación de usuarios
- ✅ Gestión completa de biblioteca personal
- ✅ CRUD completo para libros
- ✅ Navegación dinámica según estado de autenticación
- ✅ Diseño con glassmorphism y efectos visuales
- ✅ Formularios con validación
- ✅ Integración con API REST

## 🛠️ Instalación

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
   - Asegúrate de que el backend esté ejecutándose en `http://localhost:3000`
   - Las URLs de la API están configuradas en los servicios

4. **Iniciar el servidor de desarrollo**
   ```bash
   npm start
   # o
   ng serve
   ```

La aplicación estará disponible en `http://localhost:4200`

## 🏗️ Estructura del Proyecto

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
│   ├── add-book/         # Componente añadir libro
│   ├── update-books/     # Componente actualizar libros
│   ├── profile/          # Componente perfil de usuario
│   ├── app-routing.module.ts  # Configuración de rutas
│   └── app.module.ts     # Módulo principal
├── styles.css            # Estilos globales
└── index.html           # Página principal
```

## 🎨 Componentes Principales

### 🔐 Autenticación
- **LoginComponent** - Inicio de sesión de usuarios
- **RegisterComponent** - Registro de nuevos usuarios

### 📚 Gestión de Libros
- **BooksComponent** - Visualización de biblioteca personal
- **AddBookComponent** - Añadir nuevos libros
- **UpdateBooksComponent** - Editar y eliminar libros

### 👤 Perfil
- **ProfileComponent** - Gestión de información personal

## 🔧 Servicios

### UserService
- `register(userData)` - Registrar nuevo usuario
- `login(email, password)` - Iniciar sesión
- `edit(usuario)` - Actualizar información del usuario
- `isLoggedIn()` - Verificar estado de autenticación
- `getUser()` - Obtener usuario actual

### BookService
- `getBooks(id_user)` - Obtener libros del usuario
- `addBook(book)` - Crear nuevo libro
- `updateBook(id, book)` - Actualizar libro
- `deleteBook(id, id_user)` - Eliminar libro

## 🎯 Rutas Disponibles

- `/` - Redirecciona a home
- `/home` - Página de inicio/login
- `/login` - Inicio de sesión
- `/register` - Registro de usuario
- `/books` - Biblioteca personal (requiere autenticación)
- `/add-books` - Añadir libros (requiere autenticación)
- `/update-books` - Actualizar libros (requiere autenticación)
- `/profile` - Perfil de usuario (requiere autenticación)

## 🎨 Diseño y Estilos

La aplicación incluye:
- **Fondo con degradado** elegante azul-púrpura
- **Efectos glassmorphism** en tarjetas y contenedores
- **Animaciones fade-in** suaves
- **Botones con efectos hover** modernos
- **Formularios estilizados** con focus effects
- **Diseño completamente responsivo**

## 🧪 Comandos Disponibles

```bash
# Servidor de desarrollo
npm start

# Build para producción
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

## 🌐 Integración con Backend

La aplicación se conecta con la API REST del backend:
- **Base URL**: `http://localhost:3000/api`
- **Autenticación**: Gestión de sesión local
- **Comunicación**: HTTP Client de Angular con Observables

## 📱 Funcionalidades de Usuario

1. **Registro e Inicio de Sesión**
   - Crear cuenta nueva
   - Autenticación con email/contraseña
   - Gestión de sesión

2. **Gestión de Biblioteca**
   - Ver todos los libros personales
   - Añadir nuevos libros con foto
   - Editar información de libros
   - Eliminar libros con confirmación

3. **Perfil de Usuario**
   - Ver información personal
   - Editar datos del perfil
   - Cambiar contraseña

## 🔧 Configuración de Desarrollo

Generado con [Angular CLI](https://github.com/angular/angular-cli) versión 16.2.16.

### Servidor de desarrollo
`ng serve` - Navega a `http://localhost:4200/`

### Build
`ng build` - Los archivos se almacenan en el directorio `dist/`

### Tests
`ng test` - Ejecuta tests unitarios con [Karma](https://karma-runner.github.io)

## 🤝 Contribución

Este es un proyecto académico. Para contribuir:
1. Fork del proyecto
2. Crear una rama para tu feature
3. Commit de tus cambios
4. Push a la rama
5. Crear un Pull Request

## 📄 Licencia

Proyecto académico - Curso de Desarrollo Web
