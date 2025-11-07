// interfaz para el modelo User
export interface User {
  id_user?: number;
  name: string;
  last_name: string;
  email: string;
  photo?: string;
  password: string;
}

// interfaz para la respuesta del login
export interface LoginResponse {
  message: string;
  user: User;
}