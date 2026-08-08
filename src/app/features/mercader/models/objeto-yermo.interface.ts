export interface ObjetoYermo {
  id: number;
  nombre: string;
  precioCaps: number;
  descripcion: string;
  categoria: string;
  imagen: string;
  condicion: RatingApi;
  stock: number; 
  intentosRegateo: number;
}

export interface RatingApi {
  rate: number;
  count: number;
}