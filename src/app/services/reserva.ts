import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { Reserva, ReservaCreate } from '../models/reserva.model';

@Injectable({
  providedIn: 'root',
})
export class ReservaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(API_BASE_URL);

  /**
   * POST /reserva — Crea una nueva reserva.
   * Requiere autenticación (el interceptor agrega el token JWT automáticamente).
   */
  crear(reserva: ReservaCreate): Observable<Reserva> {
    return this.http.post<Reserva>(`${this.apiUrl}/reserva`, reserva);
  }

  /**
   * GET /reserva — Obtiene las reservas del usuario autenticado.
   * El backend identifica al usuario a partir del token JWT en la cabecera.
   */
  getHistorial(): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(`${this.apiUrl}/reserva`);
  }
}