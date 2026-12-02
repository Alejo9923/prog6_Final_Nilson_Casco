import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Tipo } from '../models/tipo.model';

/**
 * Servicio de acceso a la tabla de efectividades entre tipos.
 * Lee el archivo JSON local definido en los environments.
 */
@Injectable({ providedIn: 'root' })
export class TiposService {
  private readonly url = environment.tiposUrl;

  constructor(private http: HttpClient) {}

  /** Devuelve la tabla de efectividades de todos los tipos. */
  obtenerTipos(): Observable<Tipo[]> {
    return this.http.get<Tipo[]>(this.url);
  }
}