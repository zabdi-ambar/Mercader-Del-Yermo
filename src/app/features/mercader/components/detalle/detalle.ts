import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RatingModule } from 'primeng/rating';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { ObjetosYermoService, TacticaRegateo } from '../../services/objetos-yermo.service';
import { CartService } from '../../services/cart';
import { ObjetoYermo } from '../../models/objeto-yermo.interface';

@Component({
  selector: 'app-detalle',
  imports: [RatingModule, ButtonModule, FormsModule],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class DetalleComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private objetosService = inject(ObjetosYermoService);
  private cartService = inject(CartService);

  objeto = signal<ObjetoYermo | null>(null);
  cargando = signal(true);

  mensajeRegateo = signal<string | null>(null);
  exitoRegateo = signal<boolean | null>(null);
  maxIntentosRegateo = this.objetosService.MAX_INTENTOS_REGATEO;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const desdeCache = this.objetosService.obtenerPorId(id);

    if (desdeCache) {
      this.objeto.set(desdeCache);
      this.cargando.set(false);
    } else {
      this.objetosService.getObjetos().subscribe(lista => {
        this.objeto.set(lista.find(o => o.id === id) ?? null);
        this.cargando.set(false);
      });
    }
  }

  obtenerCondicion(rate: number): string {
    return this.objetosService.obtenerNombreCondicion(rate);
  }

  agregar(): void {
    const objeto = this.objeto();
    if (objeto) {
      this.cartService.add(objeto);
    }
  }

  regatear(tactica: TacticaRegateo): void {
    const objeto = this.objeto();
    if (!objeto) return;

    const resultado = this.objetosService.regatear(objeto, tactica);
    this.mensajeRegateo.set(resultado.mensaje);
    this.exitoRegateo.set(resultado.exito);
    this.objeto.set({ ...objeto });
  }

  volver(): void {
    this.router.navigate(['/']);
  }
}