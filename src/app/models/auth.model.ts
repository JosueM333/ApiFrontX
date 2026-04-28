export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  usuario: Usuario;
}

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: 'admin' | 'usuario';
}

export interface DecodedToken {
  sub: number;
  email: string;
  rol: 'admin' | 'usuario';
  nombre: string;
  exp: number;
  iat: number;
}
