/**
 * Normaliza un texto para compararlo sin distinguir mayúsculas ni tildes.
 * Ejemplo: "Psíquico" -> "psiquico".
 */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}