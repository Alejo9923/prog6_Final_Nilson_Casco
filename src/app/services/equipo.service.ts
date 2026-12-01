import { Injectable, signal } from '@angular/core';

import { MiembroEquipo } from '../models/miembro-equipo.model';

/** Clave con la que se guarda el equipo en el almacenamiento local. */
const CLAVE_ALMACENAMIENTO = 'pokedex.equipo';

/** Cantidad de espacios del equipo. */
export const TAMANO_EQUIPO = 6;

/**
 * Administra el equipo pokémon del usuario.
 * Cada cambio se guarda automáticamente en el almacenamiento local del dispositivo.
 */
@Injectable({ providedIn: 'root' })
export class EquipoService {
  /** Espacios del equipo en orden; `null` indica un espacio vacío. */
  readonly espacios = signal<(MiembroEquipo | null)[]>(this.cargar());

  /** Coloca un pokémon en el espacio indicado, reemplazando al anterior. */
  asignar(indice: number, pokemonId: number): void {
    this.actualizar(indice, { pokemonId, mote: '' });
  }

  /** Cambia el mote del integrante que ocupa el espacio indicado. */
  cambiarMote(indice: number, mote: string): void {
    const actual = this.espacios()[indice];
    if (actual) {
      this.actualizar(indice, { ...actual, mote: mote.trim() });
    }
  }

  /** Deja vacío el espacio indicado. */
  quitar(indice: number): void {
    this.actualizar(indice, null);
  }

  /** Reemplaza un espacio y guarda el equipo completo. */
  private actualizar(indice: number, miembro: MiembroEquipo | null): void {
    this.espacios.update((lista) => lista.map((m, i) => (i === indice ? miembro : m)));
    this.guardar();
  }

  private guardar(): void {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(this.espacios()));
  }

  /** Lee el equipo guardado; si no existe o es inválido, devuelve un equipo vacío. */
  private cargar(): (MiembroEquipo | null)[] {
    const vacio: (MiembroEquipo | null)[] = Array(TAMANO_EQUIPO).fill(null);
    try {
      const texto = localStorage.getItem(CLAVE_ALMACENAMIENTO);
      if (!texto) {
        return vacio;
      }
      const datos = JSON.parse(texto);
      return Array.isArray(datos) && datos.length === TAMANO_EQUIPO ? datos : vacio;
    } catch {
      return vacio;
    }
  }
}