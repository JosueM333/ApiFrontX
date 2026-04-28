import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

// --- Interfaces para el tipado estricto con el backend ---

/** Coincide con LoginRequestDTO.cs del backend (campos: email, password) */
export interface LoginRequest {
  email: string;
  password: string;
}

/** Payload para el endpoint POST /auth/registro */
export interface RegistroRequest {
  nombre: string;
  email: string;
  password: string;
}

/** Respuesta del backend tras un login exitoso (campo: token) */
export interface AuthResponse {
  token: string;
}

/** Respuesta del backend tras un registro exitoso */
export interface RegistroResponse {
  id: number;
  nombre: string;
  email: string;
  mensaje: string;
}

/** Estructura del payload decodificado del JWT */
export interface DecodedToken {
  sub: number;
  email: string;
  nombre: string;
  rol: 'admin' | 'usuario';
  exp: number;
  iat: number;
}

/** Representación del usuario extraída del token */
export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: 'admin' | 'usuario';
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_KEY = 'token';

  // BehaviorSubject para mantener el estado del usuario actual de forma reactiva.
  // Se inicializa intentando recuperar el usuario del token almacenado en localStorage.
  private readonly currentUserSubject = new BehaviorSubject<Usuario | null>(
    this.getUserFromToken()
  );

  /** Observable público del usuario actual, utilizado por componentes como el Navbar */
  readonly currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Envía las credenciales al endpoint POST /auth/login del backend.
   * Retorna un Observable<AuthResponse> con el token JWT.
   */
  login(credentials: LoginRequest): Observable<AuthResponse> {
    const url = `${environment.apiUrl}/auth/login`;

    return this.http.post<AuthResponse>(url, credentials).pipe(
      tap((response: AuthResponse) => {
        if (response && response.token) {
          localStorage.setItem(this.TOKEN_KEY, response.token);
          const user = this.getUserFromToken();
          this.currentUserSubject.next(user);
        }
      })
    );
  }

  /**
   * Envía los datos de registro al endpoint POST /auth/registro.
   * No almacena token: el usuario debe iniciar sesión después.
   */
  registro(datos: RegistroRequest): Observable<RegistroResponse> {
    const url = `${environment.apiUrl}/auth/registro`;
    return this.http.post<RegistroResponse>(url, datos);
  }

  /** Recupera el token JWT almacenado en localStorage */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /** Elimina el token del localStorage y limpia el estado del usuario */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.currentUserSubject.next(null);
  }

  /** Verifica si existe un token válido (no expirado) */
  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;
    const decoded = this.decodeToken(token);
    if (!decoded) return false;
    // Compara la expiración del token (en segundos) contra la hora actual (en milisegundos)
    return decoded.exp * 1000 > Date.now();
  }

  /** Obtiene el rol del usuario actual desde el token decodificado */
  getUserRole(): 'admin' | 'usuario' | null {
    const decoded = this.getDecodedToken();
    return decoded?.rol ?? null;
  }

  /** Obtiene el ID del usuario actual desde el token decodificado */
  getUserId(): number | null {
    const decoded = this.getDecodedToken();
    return decoded?.sub ?? null;
  }

  /** Retorna el valor actual del usuario (snapshot síncrono) */
  getCurrentUser(): Usuario | null {
    return this.currentUserSubject.value;
  }

  // --- Métodos privados de utilidad ---

  private getDecodedToken(): DecodedToken | null {
    const token = this.getToken();
    if (!token) return null;
    return this.decodeToken(token);
  }

  /** Decodifica el payload del JWT (Base64) sin verificar la firma */
  private decodeToken(token: string): DecodedToken | null {
    try {
      const payload = token.split('.')[1];
      const decoded = atob(payload);
      return JSON.parse(decoded) as DecodedToken;
    } catch {
      return null;
    }
  }

  /** Extrae un objeto Usuario a partir del token almacenado */
  private getUserFromToken(): Usuario | null {
    const decoded = this.getDecodedToken();
    if (!decoded) return null;
    return {
      id: decoded.sub,
      nombre: decoded.nombre,
      email: decoded.email,
      rol: decoded.rol,
    };
  }
}
