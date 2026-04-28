export interface Categoria {
  id: number;
  nombre: string;
}

/**
 * Interfaz que mapea la respuesta del backend (GET /atraccion).
 * Los campos coinciden con AtraccionRequestDTO.cs en camelCase.
 */
export interface Atraccion {
  id: number;
  nombre: string;
  descripcion: string;
  precioBase: number;
  ciudad: string;
  categoriaId?: number;
  activo?: boolean;
  categoria?: Categoria | string;
  // Campos opcionales que el frontend puede manejar para UI enriquecida
  imagenUrl?: string;
  duracion?: string;
  calificacion?: number;
}

/**
 * Interfaz para crear una atracción (POST /atraccion).
 * Coincide exactamente con AtraccionRequestDTO.cs del backend.
 */
export interface AtraccionCreate {
  nombre: string;
  descripcion: string;
  precioBase: number;
  ciudad: string;
  categoriaId: number;
  activo: boolean;
}
