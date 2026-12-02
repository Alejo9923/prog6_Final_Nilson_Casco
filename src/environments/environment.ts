/**
 * Configuración del entorno de desarrollo.
 * Al compilar para producción, Angular lo reemplaza por environment.prod.ts.
 */
export const environment = {
  production: false,
  // Ruta del archivo JSON con los pokémon de la 5ª generación (Teselia).
  pokedexUrl: 'assets/data/pokedex_gen5.json',
    // Ruta del archivo JSON con la tabla de efectividades entre tipos.
  tiposUrl: 'assets/data/tipos.json',
};