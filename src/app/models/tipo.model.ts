/**
 * Efectividad de un tipo atacante contra los demás, según tipos.json.
 * Solo figuran los multiplicadores distintos de 1; el resto se considera neutro.
 */
export interface Tipo {
  tipo: string;
  multiplicadores: Record<string, number>;
}