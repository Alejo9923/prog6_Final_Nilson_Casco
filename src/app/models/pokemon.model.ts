/**
 * Representa un pokémon tal como aparece en pokedex_gen5.json.
 */
export interface Pokemon {
  /** Número en la Pokédex nacional. */
  id: number;
  nombre: string;
  /** Uno o dos tipos, ya traducidos al español. */
  tipos: string[];
  /** URL de la imagen del pokémon. */
  sprite: string;
  descripcion: string;
}