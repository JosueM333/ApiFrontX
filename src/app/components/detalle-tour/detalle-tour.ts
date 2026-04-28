import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // Importante para pipes y directivas en el HTML
import { AtraccionService } from '../../services/atraccion';
import { ReservaService } from '../../services/reserva';
import { AuthService } from '../../services/auth';
import { Atraccion } from '../../models/atraccion.model';
import { ReservaCreate } from '../../models/reserva.model';

@Component({
  selector: 'app-detalle-tour',
  standalone: true, // Aseguramos que sea standalone
  imports: [RouterLink, CommonModule],
  templateUrl: './detalle-tour.html',
  styleUrl: './detalle-tour.css',
})
export class DetalleTour implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly atraccionService = inject(AtraccionService);
  private readonly reservaService = inject(ReservaService);
  private readonly authService = inject(AuthService);

  // Estados con Signals
  readonly tour = signal<Atraccion | null>(null);
  readonly loading = signal(true);
  readonly reservando = signal(false);
  readonly cantidad = signal(1);
  readonly mensaje = signal<{ tipo: 'success' | 'error'; texto: string } | null>(null);

  /** Datos de prueba (Mock) en caso de que la API no responda */
  private readonly mockTours: Atraccion[] = [
    {
      id: 1,
      nombre: 'Machu Picchu Sagrado',
      descripcion: 'Un viaje místico a la ciudadela inca más emblemática del mundo...',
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
      descripcion: 'Sumérgete en aguas turquesas y arenas blancas...',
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
      descripcion: 'Adéntrate en el pulmón verde del planeta...',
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
      descripcion: 'Vive la magia del Mediterráneo...',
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
      descripcion: 'Descubre la esencia del Japón tradicional...',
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
      descripcion: 'Una expedición épica a los confines del sur...',
      precioBase: 3750,
      ciudad: 'Patagonia, Argentina',
      categoriaId: 3,
      activo: true,
      duracion: '12 días',
      calificacion: 4.8,
    },
  ];

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/']);
      return;
    }

    // Intentamos obtener los datos de la API
    this.atraccionService.getById(id).subscribe({
      next: (data) => {
        this.tour.set(this.assignTourImage(data));
        this.loading.set(false);
      },
      error: () => {
        // Si falla la API, buscamos en los datos locales (Mock)
        const mock = this.mockTours.find((t) => t.id === id);
        if (mock) {
          this.tour.set(this.assignTourImage(mock));
        }
        this.loading.set(false);
      },
    });
  }

  /**
   * Asigna la imagen correcta basada en el ID para que coincida con el Home.
   */
  private assignTourImage(atraccion: Atraccion): Atraccion {
    const tourImages: { [key: number]: string } = {
      1: 'assets/img/tours/machu-picchu.png',
      2: 'assets/img/tours/caribbean.png',
      3: 'assets/img/tours/amazon.png',
      4: 'assets/img/tours/santorini.png',
      5: 'assets/img/tours/kyoto.png',
      6: 'assets/img/tours/patagonia.png'
    };

    const imageIndex = ((atraccion.id - 1) % 6) + 1;
    return {
      ...atraccion,
      imagenUrl: atraccion.imagenUrl || tourImages[imageIndex] || tourImages[1]
    };
  }

  incrementCantidad(): void {
    this.cantidad.update((c) => c + 1);
  }

  decrementCantidad(): void {
    this.cantidad.update((c) => (c > 1 ? c - 1 : 1));
  }

  /**
   * Método principal para realizar la reserva
   */
  reservar(): void {
    // 1. Verificación de seguridad: ¿Está el usuario logueado?
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: this.router.url },
      });
      return;
    }

    const tourData = this.tour();
    if (!tourData) return;

    this.reservando.set(true);
    this.mensaje.set(null); // Limpiamos mensajes previos

    /** * CORRECCIÓN CLAVE: Construimos el objeto JSON con los nombres 
     * exactos que espera el DTO de C# (disponibilidadId y cantidadTickets).
     * Como estamos simplificando, usamos el ID de la atracción como ID de disponibilidad.
     */
    const payload: ReservaCreate = {
      disponibilidadId: tourData.id,
      cantidadTickets: this.cantidad()
    };

    this.reservaService.crear(payload).subscribe({
      next: () => {
        this.mensaje.set({
          tipo: 'success',
          texto: '¡Reserva realizada con éxito! Revisa tu historial en el panel de usuario.',
        });
        this.reservando.set(false);
      },
      error: (err) => {
        console.error('Error capturado por la API:', err);

        // Intentamos extraer el mensaje de error del backend si existe
        const mensajeError = err.error?.message || 'Error al procesar la reserva. Verifica los datos e inténtalo de nuevo.';

        this.mensaje.set({
          tipo: 'error',
          texto: mensajeError,
        });
        this.reservando.set(false);
      },
    });
  }

  /** Formateo de precio para la interfaz */
  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  }

  /** Cálculo del total dinámico basado en la cantidad */
  get totalPrice(): string {
    const tourData = this.tour();
    if (!tourData) return '$0';
    return this.formatPrice(tourData.precioBase * this.cantidad());
  }
}