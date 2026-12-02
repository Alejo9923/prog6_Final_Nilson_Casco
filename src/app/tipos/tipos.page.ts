import { Component, OnInit, computed, signal } from '@angular/core';
import {
  IonButton,
  IonChip,
  IonContent,
  IonHeader,
  IonLabel,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { forkJoin } from 'rxjs';

import { Pokemon } from '../models/pokemon.model';
import { Tipo } from '../models/tipo.model';
import { EquipoService, TAMANO_EQUIPO } from '../services/equipo.service';
import { PokedexService } from '../services/pokedex.service';
import { TiposService } from '../services/tipos.service';
import { crearTabla, multiplicador } from '../utils/efectividad';
import { colorDelTipo } from '../utils/tipos';

/** Grupos en los que se clasifica el daño recibido, de mayor a menor. */
const GRUPOS = [
  { valor: 4, etiqueta: 'Recibe ×4 de' },
  { valor: 2, etiqueta: 'Recibe ×2 de' },
  { valor: 1, etiqueta: 'Recibe ×1 de' },
  { valor: 0.5, etiqueta: 'Recibe ×0.5 de' },
  { valor: 0.25, etiqueta: 'Recibe ×0.25 de' },
  { valor: 0, etiqueta: 'No recibe daño de' },
];

/** Estado de una marca del análisis: roja (debilidad), azul (ventaja) o vacía. */
type Marca = 'roja' | 'azul' | 'vacia';

/** Resultado del análisis del equipo para un tipo. */
interface FilaAnalisis {
  tipo: string;
  debiles: number;
  resistentes: number;
  cubiertos: number;
  defensa: Marca[];
  cobertura: Marca[];
}

/**
 * Genera la fila de marcas de un indicador: primero las rojas, luego las azules
 * y el resto vacías, hasta completar el tamaño del equipo.
 */
function crearMarcas(rojas: number, azules: number): Marca[] {
  const marcas: Marca[] = [
    ...Array.from({ length: rojas }, (): Marca => 'roja'),
    ...Array.from({ length: azules }, (): Marca => 'azul'),
  ];
  while (marcas.length < TAMANO_EQUIPO) {
    marcas.push('vacia');
  }
  return marcas;
}

/**
 * Pantalla de tipos: permite consultar la efectividad de los tipos y
 * analizar la defensa y la cobertura del equipo del usuario.
 */
@Component({
  selector: 'app-tipos',
  templateUrl: 'tipos.page.html',
  styleUrls: ['tipos.page.scss'],
  imports: [
    IonButton,
    IonChip,
    IonContent,
    IonHeader,
    IonLabel,
    IonSegment,
    IonSegmentButton,
    IonSpinner,
    IonTitle,
    IonToolbar,
  ],
})
export class TiposPage implements OnInit {
  /** Efectividades de todos los tipos, cargadas desde el JSON. */
  tipos = signal<Tipo[]>([]);

  /** Lista de pokémon, necesaria para conocer los tipos del equipo. */
  pokemon = signal<Pokemon[]>([]);

  /** Indica si la carga de datos está en curso. */
  cargando = signal(true);

  /** Indica si la carga de datos falló. */
  hayError = signal(false);

  /** Vista activa de la pantalla. */
  vista = signal<'tipos' | 'equipo'>('tipos');

  /** Tipos defensores elegidos por el usuario (máximo dos). */
  seleccion = signal<string[]>([]);

  /** Tabla de consulta construida a partir de los datos cargados. */
  private tabla = computed(() => crearTabla(this.tipos()));

  /** Nombres de todos los tipos, en el orden del JSON. */
  nombresTipos = computed(() => this.tipos().map((t) => t.tipo));

  /** Tipos atacantes agrupados según el daño que le hacen a la selección. */
  grupos = computed(() => {
    const elegidos = this.seleccion();
    if (elegidos.length === 0) {
      return [];
    }
    const tabla = this.tabla();
    return GRUPOS.map((grupo) => ({
      ...grupo,
      tipos: this.nombresTipos().filter(
        (atacante) => multiplicador(tabla, atacante, elegidos) === grupo.valor,
      ),
    })).filter((grupo) => grupo.tipos.length > 0);
  });

  /** Pokémon del equipo del usuario, con sus datos completos. */
  miEquipo = computed(() => {
    const lista = this.pokemon();
    return this.equipoService.espacios().flatMap((miembro) => {
      const encontrado = miembro ? lista.find((p) => p.id === miembro.pokemonId) : undefined;
      return encontrado ? [encontrado] : [];
    });
  });

  /** Defensa y cobertura del equipo frente a cada tipo. */
  analisis = computed<FilaAnalisis[]>(() => {
    const tabla = this.tabla();
    const equipo = this.miEquipo();

    return this.nombresTipos().map((tipo) => {
      let debiles = 0;
      let resistentes = 0;
      let cubiertos = 0;

      for (const integrante of equipo) {
        const dano = multiplicador(tabla, tipo, integrante.tipos);
        if (dano > 1) {
          debiles++;
        } else if (dano < 1) {
          resistentes++;
        }
        // Cobertura: alguno de sus propios tipos le hace daño súper efectivo a este tipo.
        if (integrante.tipos.some((propio) => multiplicador(tabla, propio, [tipo]) > 1)) {
          cubiertos++;
        }
      }

      return {
        tipo,
        debiles,
        resistentes,
        cubiertos,
        defensa: crearMarcas(debiles, resistentes),
        cobertura: crearMarcas(0, cubiertos),
      };
    });
  });

  /** Tipos frente a los que el equipo tiene más débiles que resistentes. */
  debilidades = computed(() =>
    this.analisis()
      .filter((fila) => fila.debiles > fila.resistentes)
      .map((fila) => fila.tipo),
  );

  /** Tipos que ningún integrante del equipo puede golpear con ventaja. */
  sinCobertura = computed(() =>
    this.analisis()
      .filter((fila) => fila.cubiertos === 0)
      .map((fila) => fila.tipo),
  );

  constructor(
    private tiposService: TiposService,
    private pokedexService: PokedexService,
    private equipoService: EquipoService,
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  /** Solicita los datos a los servicios y actualiza el estado de la pantalla. */
  cargarDatos(): void {
    this.cargando.set(true);
    this.hayError.set(false);

    forkJoin({
      tipos: this.tiposService.obtenerTipos(),
      pokemon: this.pokedexService.obtenerPokemon(),
    }).subscribe({
      next: ({ tipos, pokemon }) => {
        this.tipos.set(tipos);
        this.pokemon.set(pokemon);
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

  /** Cambia entre la vista de tipos y la del equipo. */
  alCambiarVista(evento: Event): void {
    const valor = (evento as CustomEvent).detail.value;
    if (valor === 'tipos' || valor === 'equipo') {
      this.vista.set(valor);
    }
  }

  /**
   * Agrega o quita un tipo de la selección. Si ya hay dos elegidos,
   * el nuevo reemplaza al más antiguo.
   */
  alternarTipo(tipo: string): void {
    const actual = this.seleccion();
    if (actual.includes(tipo)) {
      this.seleccion.set(actual.filter((t) => t !== tipo));
    } else if (actual.length < 2) {
      this.seleccion.set([...actual, tipo]);
    } else {
      this.seleccion.set([actual[1], tipo]);
    }
  }
}