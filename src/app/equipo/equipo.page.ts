import { Component, OnInit, computed, signal } from '@angular/core';
import {
  ActionSheetController,
  AlertController,
  IonAvatar,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonChip,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonSearchbar,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { MiembroEquipo } from '../models/miembro-equipo.model';
import { Pokemon } from '../models/pokemon.model';
import { EquipoService } from '../services/equipo.service';
import { PokedexService } from '../services/pokedex.service';
import { normalizar } from '../utils/texto';
import { colorDelTipo } from '../utils/tipos';

/** Datos listos para mostrar de un espacio ocupado del equipo. */
interface Integrante {
  miembro: MiembroEquipo;
  pokemon: Pokemon;
}

/**
 * Pantalla del equipo: seis espacios donde el usuario arma su equipo pokémon,
 * pudiendo ponerle un mote a cada integrante.
 */
@Component({
  selector: 'app-equipo',
  templateUrl: 'equipo.page.html',
  styleUrls: ['equipo.page.scss'],
  imports: [
    IonAvatar,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonChip,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonModal,
    IonSearchbar,
    IonSpinner,
    IonTitle,
    IonToolbar,
  ],
})
export class EquipoPage implements OnInit {
  /** Lista completa de pokémon, usada para elegir y para mostrar los datos. */
  pokemon = signal<Pokemon[]>([]);

  /** Indica si la carga de datos está en curso. */
  cargando = signal(true);

  /** Indica si la carga de datos falló. */
  hayError = signal(false);

  /** Controla si el selector de pokémon está abierto. */
  selectorAbierto = signal(false);

  /** Texto escrito en el buscador del selector. */
  busqueda = signal('');

  /** Espacio del equipo sobre el que se está trabajando. */
  private espacioActivo = 0;

  /** Los seis espacios con sus datos; `null` si el espacio está vacío. */
  integrantes = computed<(Integrante | null)[]>(() =>
    this.equipoService.espacios().map((miembro) => {
      const pokemon = miembro ? this.pokemon().find((p) => p.id === miembro.pokemonId) : undefined;
      return miembro && pokemon ? { miembro, pokemon } : null;
    }),
  );

  /** Pokémon del selector que coinciden con la búsqueda. */
  resultados = computed(() => {
    const texto = normalizar(this.busqueda());
    return this.pokemon().filter((p) => normalizar(p.nombre).includes(texto));
  });

  constructor(
    private pokedexService: PokedexService,
    private equipoService: EquipoService,
    private actionSheetCtrl: ActionSheetController,
    private alertCtrl: AlertController,
  ) {}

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

  /** Acción al pulsar un espacio: elegir pokémon si está vacío, o abrir el menú. */
  alPulsarEspacio(indice: number): void {
    this.espacioActivo = indice;
    if (this.equipoService.espacios()[indice]) {
      void this.abrirMenu(indice);
    } else {
      this.abrirSelector();
    }
  }

  /** Coloca el pokémon elegido en el espacio activo y cierra el selector. */
  elegir(pokemon: Pokemon): void {
    this.equipoService.asignar(this.espacioActivo, pokemon.id);
    this.cerrarSelector();
  }

  cerrarSelector(): void {
    this.selectorAbierto.set(false);
  }

  /** Actualiza el texto de búsqueda a partir del evento del buscador. */
  alBuscar(evento: Event): void {
    this.busqueda.set((evento as CustomEvent).detail.value ?? '');
  }

  private abrirSelector(): void {
    this.busqueda.set('');
    this.selectorAbierto.set(true);
  }

  /** Muestra las opciones disponibles para un espacio ocupado. */
  private async abrirMenu(indice: number): Promise<void> {
    const menu = await this.actionSheetCtrl.create({
      header: `Espacio ${indice + 1}`,
      buttons: [
        { text: 'Poner mote', handler: () => void this.pedirMote(indice) },
        { text: 'Cambiar pokémon', handler: () => this.abrirSelector() },
        { text: 'Quitar del equipo', role: 'destructive', handler: () => this.equipoService.quitar(indice) },
        { text: 'Cancelar', role: 'cancel' },
      ],
    });
    await menu.present();
  }

  /** Pide el mote del integrante y lo guarda. Un texto vacío lo elimina. */
  private async pedirMote(indice: number): Promise<void> {
    const actual = this.equipoService.espacios()[indice]?.mote ?? '';
    const alerta = await this.alertCtrl.create({
      header: 'Mote',
      inputs: [
        {
          name: 'mote',
          type: 'text',
          value: actual,
          placeholder: 'Sin mote',
          attributes: { maxlength: 12 },
        },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Guardar', handler: (datos) => this.equipoService.cambiarMote(indice, datos.mote ?? '') },
      ],
    });
    await alerta.present();
  }
}