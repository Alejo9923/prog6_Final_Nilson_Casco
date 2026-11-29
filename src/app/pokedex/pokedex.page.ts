import { colorDelTipo } from '../utils/tipos';
import { Component, OnInit, signal } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSpinner,
  IonButton,
  IonGrid, IonRow, IonCol,
  IonCard, IonCardContent,
  IonChip,
  IonModal, IonButtons
} from '@ionic/angular';

import { Pokemon } from '../models/pokemon.model';
import { PokedexService } from '../services/pokedex.service';

/**
 * Pantalla principal: muestra el listado de pokémon de la 5ª generación.
 */
@Component({
  selector: 'app-pokedex',
  templateUrl: 'pokedex.page.html',
  styleUrls: ['pokedex.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSpinner,
    IonButton,
    IonGrid, IonRow, IonCol,
    IonCard, IonCardContent,
    IonChip,
    IonModal, IonButtons,
  ],
})
export class PokedexPage implements OnInit {
  /*
   * Estado de la pantalla. Se usan signals para que la vista se actualice
   * al cambiar los datos, ya que la aplicación funciona sin zone.js.
   */
  pokemon = signal<Pokemon[]>([]);

  /** Indica si la petición está en curso. */
  cargando = signal(true);

  /** Indica si la última petición falló. */
  hayError = signal(false);

  /** Pokémon cuyo detalle se muestra en el modal. */
  seleccionado = signal<Pokemon | null>(null);

  /** Controla si el modal está abierto. Es independiente de `seleccionado`
   *  para que el contenido no desaparezca durante la animación de cierre. */
  detalleAbierto = signal(false);

  constructor(private pokedexService: PokedexService) {}

  ngOnInit(): void {
    this.cargarPokemon();
  }

  /** Solicita los datos al servicio y actualiza el estado de la pantalla. */
  cargarPokemon(): void {
    this.cargando.set(true);
    this.hayError.set(false);

    this.pokedexService.obtenerPokemon().subscribe({
      next: (datos) => {
        this.pokemon.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.hayError.set(true);
        this.cargando.set(false);
      },
    });
  }

  /** Color de fondo del chip de un tipo (se usa desde la plantilla). */
  colorTipo(tipo: string): string {
    return colorDelTipo(tipo);
  }

  /** Abre el modal con el detalle del pokémon indicado. */
  abrirDetalle(pokemon: Pokemon): void {
    this.seleccionado.set(pokemon);
    this.detalleAbierto.set(true);
  }

  /** Cierra el modal de detalle. */
  cerrarDetalle(): void {
    this.detalleAbierto.set(false);
  }
}