/**
 * Configuración del entorno de producción.
 * Debe mantener las mismas propiedades que environment.ts.
 */
export const environment = {
  production: true,
  // Ruta del archivo JSON con los pokémon de la 5ª generación (Teselia).
  pokedexUrl: 'assets/data/pokedex_gen5.json',
    // Ruta del archivo JSON con la tabla de efectividades entre tipos.
  tiposUrl: 'assets/data/tipos.json',
};