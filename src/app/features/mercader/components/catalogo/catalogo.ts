import { Component, inject, signal, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';
import { ObjetosYermoService } from '../../services/objetos-yermo.service';
import { CartService } from '../../services/cart';
import { ObjetoYermo } from '../../models/objeto-yermo.interface';

@Component({
  selector: 'app-catalogo',
  imports: [CardModule, ButtonModule, RatingModule, FormsModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class CatalogoComponent {
  private objetosService = inject(ObjetosYermoService);
  private cartService = inject(CartService);
  private router = inject(Router);

  objetos = toSignal(this.objetosService.getObjetos(), { initialValue: [] });

  categoriaSeleccionada = signal<string>('Todas');
  busqueda = signal<string>('');

  private nombresCategorias: Record<string, string> = {
    "men's clothing": 'Ropa de Hombre',
    "women's clothing": 'Ropa de Mujer',
    "jewelery": 'Chatarra Valiosa',
    "electronics": 'Tecnología Pre-Guerra'
  };

  categorias = computed(() => {
    const todas = this.objetos().map(o => o.categoria);
    return ['Todas', ...new Set(todas)];
  });

  objetosFiltrados = computed(() => {
    const categoria = this.categoriaSeleccionada();
    const texto = this.busqueda().toLowerCase().trim();

    return this.objetos().filter(objeto => {
      const coincideCategoria = categoria === 'Todas' || objeto.categoria === categoria;
      const coincideBusqueda = objeto.nombre.toLowerCase().includes(texto);
      return coincideCategoria && coincideBusqueda;
    });
  });

  seleccionarCategoria(categoria: string): void {
    this.categoriaSeleccionada.set(categoria);
  }

  actualizarBusqueda(valor: string): void {
    this.busqueda.set(valor);
  }

  obtenerNombreCategoria(categoria: string): string {
    return this.nombresCategorias[categoria] ?? categoria;
  }

  obtenerCondicion(rate: number): string {
    return this.objetosService.obtenerNombreCondicion(rate);
  }

 
  stockDisponible(objeto: ObjetoYermo): number {
    const enCarrito = this.cartService.items().find(item => item.objeto.id === objeto.id)?.cantidad ?? 0;
    return objeto.stock - enCarrito;
  }

  agregarObjeto(objeto: ObjetoYermo): void {
    if (this.stockDisponible(objeto) > 0) { 
      this.cartService.add(objeto);
    }
  }

  irADetalle(id: number): void {
    this.router.navigate(['/objeto', id]);
  }
}