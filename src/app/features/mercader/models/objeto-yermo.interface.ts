export interface ObjetoYermo {
  id: number;
  nombre: string;
  precioCaps: number;
  descripcion: string;
  categoria: string;
  imagen: string;
  condicion: RatingApi;
  stock: number; // simulado, igual que en el ejemplo del profe
}

export interface RatingApi {
  rate: number;
  count: number;
}
