import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Pokemon } from '../models/pokemon.model';

/**
 * Servicio de acceso a los datos de la Pokédex.
 * Lee el archivo JSON local definido en los environments.
 */
@Injectable({ providedIn: 'root' })
export class PokedexService {
  private readonly url = environment.pokedexUrl;

  constructor(private http: HttpClient) {}

  /** Devuelve la lista completa de pokémon de la 5ª generación. */
  obtenerPokemon(): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(this.url);
  }
}