import { Injectable, signal, computed } from '@angular/core';
import { ObjetoYermo } from '../models/objeto-yermo.interface';

export interface ItemInventario {
  objeto: ObjetoYermo;
  cantidad: number;
}

const SALDO_INICIAL = 3000;

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private _items = signal<ItemInventario[]>([]);
  private _saldoCaps = signal<number>(SALDO_INICIAL);

  items = this._items.asReadonly();
  saldoCaps = this._saldoCaps.asReadonly();

  totalItems = computed(() =>
    this._items().reduce((total, item) => total + item.cantidad, 0)
  );

  subtotalCaps = computed(() =>
    this._items().reduce((total, item) => total + (item.objeto.precioCaps * item.cantidad), 0)
  );

  saldoDisponible = computed(() => this._saldoCaps() - this.subtotalCaps());

  puedePagar = computed(() => this._items().length > 0 && this.saldoDisponible() >= 0);

  add(objeto: ObjetoYermo): void {
    const items = this._items();
    const itemExistente = items.find(item => item.objeto.id === objeto.id);

    if (itemExistente) {
      this._items.set(
        items.map(item =>
          item.objeto.id === objeto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      this._items.set([...items, { objeto, cantidad: 1 }]);
    }
  }

  incrementar(objetoId: number): void {
    this._items.set(
      this._items().map(item =>
        item.objeto.id === objetoId
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    );
  }

  decrementar(objetoId: number): void {
    const items = this._items();
    const item = items.find(i => i.objeto.id === objetoId);

    if (item && item.cantidad <= 1) {
      this.eliminar(objetoId);
      return;
    }

    this._items.set(
      items.map(item =>
        item.objeto.id === objetoId
          ? { ...item, cantidad: item.cantidad - 1 }
          : item
      )
    );
  }

  eliminar(objetoId: number): void {
    this._items.set(this._items().filter(item => item.objeto.id !== objetoId));
  }

  clear(): void {
    this._items.set([]);
  }

  confirmarPago(): boolean {
    if (!this.puedePagar()) return false;
    this._saldoCaps.update(saldo => saldo - this.subtotalCaps());
    this.clear();
    return true;
  }
}