import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AtraccionService } from '../../services/atraccion';
import { Atraccion } from '../../models/atraccion.model';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly atraccionService = inject(AtraccionService);
  private readonly router = inject(Router);

  readonly atracciones = signal<Atraccion[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  /** Mock data usado como fallback cuando la API no está disponible */
  private readonly mockData: Atraccion[] = [
    {
      id: 1,
      nombre: 'Machu Picchu Sagrado',
      descripcion:
        'Un viaje místico a la ciudadela inca más emblemática del mundo, suspendida entre nubes y montañas.',
      precioBase: 1299,
      ciudad: 'Cusco, Perú',
      categoriaId: 1,
      activo: true,
      duracion: '5 días',
      calificacion: 4.9,
    },
    {
      id: 2,
      nombre: 'Caribe Cristalino',
      descripcion:
        'Sumérgete en aguas turquesas y arenas blancas en las islas más exclusivas del Caribe.',
      precioBase: 2450,
      ciudad: 'Islas del Caribe',
      categoriaId: 2,
      activo: true,
      duracion: '7 días',
      calificacion: 4.8,
    },
    {
      id: 3,
      nombre: 'Amazonia Salvaje',
      descripcion:
        'Adéntrate en el pulmón verde del planeta con guías expertos y experiencias únicas.',
      precioBase: 1850,
      ciudad: 'Amazonas, Brasil',
      categoriaId: 3,
      activo: true,
      duracion: '6 días',
      calificacion: 4.7,
    },
    {
      id: 4,
      nombre: 'Santorini Atardecer',
      descripcion:
        'Vive la magia del Mediterráneo desde las terrazas blancas de Santorini al atardecer.',
      precioBase: 3200,
      ciudad: 'Santorini, Grecia',
      categoriaId: 2,
      activo: true,
      duracion: '8 días',
      calificacion: 5.0,
    },
    {
      id: 5,
      nombre: 'Kyoto Imperial',
      descripcion:
        'Descubre la esencia del Japón tradicional entre templos ancestrales y jardines de cerezo.',
      precioBase: 2890,
      ciudad: 'Kyoto, Japón',
      categoriaId: 1,
      activo: true,
      duracion: '10 días',
      calificacion: 4.9,
    },
    {
      id: 6,
      nombre: 'Patagonia Extrema',
      descripcion:
        'Una expedición épica a los confines del sur, entre glaciares milenarios y paisajes sobrecogedores.',
      precioBase: 3750,
      ciudad: 'Patagonia, Argentina',
      categoriaId: 3,
      activo: true,
      duracion: '12 días',
      calificacion: 4.8,
    },
  ];

  ngOnInit(): void {
    this.atraccionService.getAll().subscribe({
      next: (data) => {
        // Asignamos imágenes deterministas basadas en el ID
        this.atracciones.set(this.assignTourImages(data));
        this.loading.set(false);
      },
      error: () => {
        // Fallback a mock data con imágenes deterministas
        this.atracciones.set(this.assignTourImages(this.mockData));
        this.loading.set(false);
      },
    });
  }

  /**
   * Asigna una imagen específica basada en el ID para mantener consistencia.
   */
  private assignTourImages(list: Atraccion[]): Atraccion[] {
    const tourImages: { [key: number]: string } = {
      1: 'assets/img/tours/machu-picchu.png',
      2: 'assets/img/tours/caribbean.png',
      3: 'assets/img/tours/amazon.png',
      4: 'assets/img/tours/santorini.png',
      5: 'assets/img/tours/kyoto.png',
      6: 'assets/img/tours/patagonia.png'
    };

    return list.map(item => {
      // Si el ID no está en el mapa (ej. nuevos registros), usamos el módulo para asignar una
      const imageIndex = ((item.id - 1) % 6) + 1;
      return {
        ...item,
        imagenUrl: item.imagenUrl || tourImages[imageIndex] || tourImages[1]
      };
    });
  }

  navigateToTour(id: number): void {
    this.router.navigate(['/tour', id]);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  }
}
