/**
 * Color asociado a cada tipo de pokémon.
 * Las claves coinciden con los nombres de tipo de pokedex_gen5.json.
 * Los tonos son oscuros para mantener buen contraste con texto blanco.
 */
export const COLORES_TIPO: Record<string, string> = {
  Normal: '#8A8A59',
  Fuego: '#D9631E',
  Agua: '#3F6FE0',
  Planta: '#3E8E2B',
  Eléctrico: '#C9A100',
  Hielo: '#4FA9A5',
  Lucha: '#B02A24',
  Veneno: '#8E3590',
  Tierra: '#B8933A',
  Volador: '#7C65D8',
  Psíquico: '#E03A6E',
  Bicho: '#8A9A10',
  Roca: '#8F7D25',
  Fantasma: '#5E457F',
  Dragón: '#5A2BD6',
  Siniestro: '#5A4636',
  Acero: '#7F7F9A',
  Hada: '#C0679A',
};

/** Color por defecto para un tipo que no figure en la tabla. */
const COLOR_DESCONOCIDO = '#777777';

/** Devuelve el color del tipo indicado. */
export function colorDelTipo(tipo: string): string {
  return COLORES_TIPO[tipo] ?? COLOR_DESCONOCIDO;
}