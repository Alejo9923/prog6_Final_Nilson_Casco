/**
 * Configuración del entorno de desarrollo.
 * Al compilar para producción, Angular lo reemplaza por environment.prod.ts.
 */
export const environment = {
  production: false,
  // Ruta del archivo JSON con los pokémon de la 5ª generación (Teselia).
  pokedexUrl: 'assets/data/pokedex_gen5.json',
};