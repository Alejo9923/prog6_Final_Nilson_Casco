import { Component, OnInit, computed, signal } from '@angular/core';
import {
  IonButton,
  IonChip,
  IonContent,
  IonHeader,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { Tipo } from '../models/tipo.model';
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

/**
 * Pantalla de tipos: permite elegir uno o dos tipos defensores y muestra
 * cuánto daño recibe de cada tipo atacante.
 */
@Component({
  selector: 'app-tipos',
  templateUrl: 'tipos.page.html',
  styleUrls: ['tipos.page.scss'],
  imports: [IonButton, IonChip, IonContent, IonHeader, IonSpinner, IonTitle, IonToolbar],
})
export class TiposPage implements OnInit {
  /** Efectividades de todos los tipos, cargadas desde el JSON. */
  tipos = signal<Tipo[]>([]);

  /** Indica si la carga de datos está en curso. */
  cargando = signal(true);

  /** Indica si la carga de datos falló. */
  hayError = signal(false);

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
      tipos: this.nombresTipos().filter((atacante) => multiplicador(tabla, atacante, elegidos) === grupo.valor),
    })).filter((grupo) => grupo.tipos.length > 0);
  });

  constructor(private tiposService: TiposService) {}

  ngOnInit(): void {
    this.cargarTipos();
  }

  /** Solicita los datos al servicio y actualiza el estado de la pantalla. */
  cargarTipos(): void {
    this.cargando.set(true);
    this.hayError.set(false);

    this.tiposService.obtenerTipos().subscribe({
      next: (datos) => {
        this.tipos.set(datos);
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