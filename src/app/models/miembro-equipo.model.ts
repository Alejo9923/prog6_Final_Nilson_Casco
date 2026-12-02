/**
 * Un integrante del equipo pokémon del usuario.
 * Solo guarda la referencia al pokémon; sus datos se obtienen de la Pokédex.
 */
export interface MiembroEquipo {
  /** Número en la Pokédex nacional del pokémon elegido. */
  pokemonId: number;
  /** Apodo opcional; cadena vacía si no tiene. */
  mote: string;
}