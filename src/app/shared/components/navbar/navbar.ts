import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../../features/mercader/services/cart';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  private cartService = inject(CartService);
  private router = inject(Router);

  totalItems = this.cartService.totalItems;
  saldoDisponible = this.cartService.saldoDisponible;
  subtotalCaps = this.cartService.subtotalCaps;

  irAlCarrito(): void {
    this.router.navigate(['/carrito']);
  }
}