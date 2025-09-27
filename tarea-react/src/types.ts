export interface Review {
  usuario: string;
  texto: string;
  fecha: string;
}

export interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  reseñas: Review[];
}