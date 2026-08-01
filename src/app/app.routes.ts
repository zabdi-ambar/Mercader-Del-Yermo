import { Routes } from '@angular/router';
import { CatalogoComponent } from './features/mercader/components/catalogo/catalogo';
import { CarritoComponent } from './features/mercader/components/carrito/carrito';
import { DetalleComponent } from './features/mercader/components/detalle/detalle';

export const routes: Routes = [
  { path: '', component: CatalogoComponent },
  { path: 'carrito', component: CarritoComponent },
  { path: 'objeto/:id', component: DetalleComponent }
];