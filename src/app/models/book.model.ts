// interfaz para el modelo Book
export interface Book {
  id_book?: number;
  id_user: number;
  title: string;
  type: 'Tapa blanda' | 'Tapa Dura';
  author: string;
  price: number;
  photo?: string;
}