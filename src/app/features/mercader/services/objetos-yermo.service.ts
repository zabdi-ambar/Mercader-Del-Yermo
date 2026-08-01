import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ObjetoYermo } from '../models/objeto-yermo.interface';

interface ProductoApiCrudo {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface VarianteTematica {
  imagen: string;
  nombre: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class ObjetosYermoService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  private _cache = signal<ObjetoYermo[]>([]);

  private variantesRopaHombre: VarianteTematica[] = [
    {
      imagen: 'assets/botas.jpg',
      nombre: 'Botas Reforzadas del Yermo',
      descripcion: 'Botas de cuero curtido reforzadas con placas metálicas, ideales para caminar entre escombros radiactivos.'
    },
    {
      imagen: 'assets/chaqueta.jpg',
      nombre: 'Chaqueta de Cuero Trotamundos',
      descripcion: 'Chaqueta de cuero desgastado con hombreras reforzadas, perfecta para sobrevivir las tormentas de arena del yermo.'
    },
    {
      imagen: 'assets/chaqueta 2.webp',
      nombre: 'Chaqueta Táctica del Explorador',
      descripcion: 'Chaqueta táctica reforzada, usada por exploradores que se aventuran más allá de los asentamientos seguros.'
    },
    {
      imagen: 'assets/guantes.jpg',
      nombre: 'Guantes Mecánicos de Chatarra',
      descripcion: 'Guantes ensamblados con piezas metálicas recicladas, perfectos para manipular maquinaria oxidada.'
    },
    {
      imagen: 'assets/lentes.jpg',
      nombre: 'Gafas Fantasma del Polvo',
      descripcion: 'Gafas herméticas que filtran el polvo radiactivo y la arena del yermo.'
    },
    {
      imagen: 'assets/pantalones.jpg',
      nombre: 'Pantalones de Faena del Yermo',
      descripcion: 'Pantalones resistentes reforzados en las rodillas, ideales para expediciones largas por territorio hostil.'
    }
  ];

  private variantesRopaMujer: VarianteTematica[] = [
    {
      imagen: 'assets/abrigo desgastado.jpg',
      nombre: 'Abrigo Desgastado de la Errante',
      descripcion: 'Abrigo grueso deshilachado por los años, conserva el calor incluso en las noches más frías del yermo.'
    },
    {
      imagen: 'assets/botines gastados.jpg',
      nombre: 'Botines Gastados de Explorador',
      descripcion: 'Botines resistentes con suela reforzada, perfectos para recorrer largas distancias entre ruinas.'
    },
    {
      imagen: 'assets/capucha rasgada.jpg',
      nombre: 'Capucha Rasgada del Nómada',
      descripcion: 'Capucha remendada que protege del sol abrasador y oculta el rostro de miradas indeseadas.'
    },
    {
      imagen: 'assets/mascara de gas.jpg',
      nombre: 'Máscara de Gas Reconstruida',
      descripcion: 'Máscara antigua restaurada con piezas de repuesto, filtra el aire contaminado del yermo.'
    },
    {
      imagen: 'assets/mitones de cuero.jpg',
      nombre: 'Mitones de Cuero Curtido',
      descripcion: 'Mitones gruesos de cuero curtido, ideales para manipular chatarra sin lastimarse las manos.'
    },
    {
      imagen: 'assets/mochila.jpg',
      nombre: 'Mochila de Supervivencia',
      descripcion: 'Mochila resistente con múltiples compartimentos, esencial para cargar suministros en expediciones largas.'
    }
  ];

  private variantesJoyeria: VarianteTematica[] = [
    {
      imagen: 'assets/anillo de metal.jpg',
      nombre: 'Anillo de Metal Fundido',
      descripcion: 'Anillo forjado a partir de chatarra fundida, símbolo de estatus entre los comerciantes del yermo.'
    },
    {
      imagen: 'assets/collar de dientes.jpg',
      nombre: 'Collar de Colmillos del Cazador',
      descripcion: 'Collar hecho con colmillos de criaturas mutantes, trofeo de quienes sobreviven al yermo.'
    },
    {
      imagen: 'assets/llavero.jpg',
      nombre: 'Llavero de Recuerdos Perdidos',
      descripcion: 'Llavero oxidado con placas grabadas, resto de una vida antes de la guerra.'
    },
    {
      imagen: 'assets/nucleo de energia.jpg',
      nombre: 'Núcleo de Energía Portátil',
      descripcion: 'Pequeño núcleo energético recuperado de maquinaria pre-guerra, muy codiciado en el mercado negro.'
    }
  ];

  private variantesElectronica: VarianteTematica[] = [
    {
      imagen: 'assets/computadora vieja.jpg',
      nombre: 'Terminal de Cómputo Pre-Guerra',
      descripcion: 'Terminal antigua recuperada de un búnker, aún conserva archivos parcialmente legibles.'
    },
    {
      imagen: 'assets/Contador Geiger.jpg',
      nombre: 'Contador Geiger Portátil',
      descripcion: 'Dispositivo esencial para detectar niveles de radiación antes de adentrarse en zonas contaminadas.'
    },
    {
      imagen: 'assets/Monitor CRT roto.jpg',
      nombre: 'Monitor CRT Fracturado',
      descripcion: 'Monitor de tubo de rayos catódicos con la pantalla agrietada, aún emite un tenue parpadeo.'
    },
    {
      imagen: 'assets/Radio antigua oxidada.jpg',
      nombre: 'Radio de Onda Corta Oxidada',
      descripcion: 'Radio pre-guerra oxidada por el tiempo, útil para captar transmisiones de asentamientos lejanos.'
    },
    {
      imagen: 'assets/Walkie-talkie militar desgastado.jpg',
      nombre: 'Walkie-Talkie Militar Desgastado',
      descripcion: 'Equipo de comunicación militar usado por patrullas de reconocimiento antes de la guerra.'
    },
    {
      imagen: 'assets/casco con oxido.jpg',
      nombre: 'Casco Táctico Oxidado',
      descripcion: 'Casco militar con visor integrado, corroído por años de exposición a la intemperie del yermo.'
    }
  ];

  getObjetos(): Observable<ObjetoYermo[]> {
    return this.http.get<ProductoApiCrudo[]>(`${this.apiUrl}/products`).pipe(
      map(productos => {
        const variantesPorCategoria: Record<string, VarianteTematica[]> = {
          "men's clothing": this.mezclar(this.variantesRopaHombre),
          "women's clothing": this.mezclar(this.variantesRopaMujer),
          "jewelery": this.mezclar(this.variantesJoyeria),
          "electronics": this.mezclar(this.variantesElectronica)
        };
        const contadores: Record<string, number> = {
          "men's clothing": 0,
          "women's clothing": 0,
          "jewelery": 0,
          "electronics": 0
        };

        return productos.map(producto => {
          const variantes = variantesPorCategoria[producto.category];

          if (variantes) {
            const indice = contadores[producto.category] % variantes.length;
            const variante = variantes[indice];
            contadores[producto.category]++;
            return this.construirDesdeVariante(producto, variante);
          }

          return this.construirGenerico(producto);
        });
      }),
      tap(lista => this._cache.set(lista))
    );
  }

  getCategorias(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/products/categories`);
  }

  obtenerPorId(id: number): ObjetoYermo | undefined {
    return this._cache().find(o => o.id === id);
  }

  private mezclar<T>(arreglo: T[]): T[] {
    const copia = [...arreglo];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  private construirDesdeVariante(producto: ProductoApiCrudo, variante: VarianteTematica): ObjetoYermo {
    return {
      id: producto.id,
      nombre: variante.nombre,
      precioCaps: Math.round(producto.price * 10),
      descripcion: variante.descripcion,
      categoria: producto.category,
      imagen: variante.imagen,
      condicion: producto.rating,
      stock: Math.floor(Math.random() * 20) + 1
    };
  }

  private construirGenerico(producto: ProductoApiCrudo): ObjetoYermo {
    return {
      id: producto.id,
      nombre: producto.title,
      precioCaps: Math.round(producto.price * 10),
      descripcion: producto.description,
      categoria: producto.category,
      imagen: producto.image,
      condicion: producto.rating,
      stock: Math.floor(Math.random() * 20) + 1
    };
  }

  obtenerNombreCondicion(rate: number): string {
    if (rate < 2) return 'Chatarra';
    if (rate < 3) return 'Desgastado';
    if (rate < 4) return 'Bueno';
    return 'Excelente';
  }
}