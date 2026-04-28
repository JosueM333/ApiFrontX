import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { Atraccion, AtraccionCreate, Categoria } from '../models/atraccion.model';

@Injectable({
  providedIn: 'root',
})
export class AtraccionService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(API_BASE_URL);

  /** GET /atraccion — Obtiene todas las atracciones (público, sin autenticación) */
  getAll(): Observable<Atraccion[]> {
    return this.http.get<Atraccion[]>(`${this.apiUrl}/atraccion`);
  }

  /** GET /atraccion/:id — Obtiene una atracción por su ID */
  getById(id: number): Observable<Atraccion> {
    return this.http.get<Atraccion>(`${this.apiUrl}/atraccion/${id}`);
  }

  /** POST /atraccion — Crea una nueva atracción (requiere autenticación admin) */
  create(atraccion: AtraccionCreate): Observable<Atraccion> {
    return this.http.post<Atraccion>(`${this.apiUrl}/atraccion`, atraccion);
  }

  /** GET /categorias — Obtiene todas las categorías disponibles */
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.apiUrl}/categorias`);
  }
}
