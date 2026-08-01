import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-carrito',
  imports: [ButtonModule],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class CarritoComponent {
  private cartService = inject(CartService);
  private router = inject(Router);

  items = this.cartService.items;
  totalItems = this.cartService.totalItems;
  subtotalCaps = this.cartService.subtotalCaps;
  saldoCaps = this.cartService.saldoCaps;
  saldoDisponible = this.cartService.saldoDisponible;
  puedePagar = this.cartService.puedePagar;

  incrementar(objetoId: number): void {
    this.cartService.incrementar(objetoId);
  }

  decrementar(objetoId: number): void {
    this.cartService.decrementar(objetoId);
  }

  eliminar(objetoId: number): void {
    this.cartService.eliminar(objetoId);
  }

  vaciarInventario(): void {
    this.cartService.clear();
  }

  volverAlCatalogo(): void {
    this.router.navigate(['/']);
  }

  pagar(): void {
    const total = this.subtotalCaps();
    const exito = this.cartService.confirmarPago();

    if (exito) {
      alert(`Transacción completada. Pagaste ${total} Caps al mercader.`);
      this.router.navigate(['/']);
    } else {
      alert('No tienes suficientes Caps para completar esta transacción.');
    }
  }
}