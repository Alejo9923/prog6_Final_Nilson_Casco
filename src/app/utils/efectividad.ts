import { Tipo } from '../models/tipo.model';

/** Tabla de consulta rápida: tipo atacante -> multiplicadores por tipo defensor. */
export type TablaTipos = Map<string, Record<string, number>>;

/** Convierte la lista de tipos cargada del JSON en una tabla de consulta. */
export function crearTabla(tipos: Tipo[]): TablaTipos {
  return new Map(tipos.map((t) => [t.tipo, t.multiplicadores]));
}

/**
 * Multiplicador de daño de un ataque de tipo `atacante` contra un pokémon
 * con los tipos `defensores`. Con dos tipos se multiplican los valores
 * (por ejemplo, 2 × 2 = 4 o 2 × 0.5 = 1).
 */
export function multiplicador(
  tabla: TablaTipos,
  atacante: string,
  defensores: string[],
): number {
  const ataque = tabla.get(atacante) ?? {};
  return defensores.reduce((total, defensor) => total * (ataque[defensor] ?? 1), 1);
}