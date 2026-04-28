import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ReservaService } from '../../services/reserva';
import { Reserva } from '../../models/reserva.model';

@Component({
  selector: 'app-mis-reservas',
  imports: [DatePipe],
  templateUrl: './mis-reservas.html',
  styleUrl: './mis-reservas.css',
})
export class MisReservas implements OnInit {
  private readonly reservaService = inject(ReservaService);

  readonly reservas = signal<Reserva[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  /** Mock data fallback */
  private readonly mockReservas: Reserva[] = [
    {
      numeroReserva: 1,
      nombreAtraccion: 'Santorini Atardecer',
      fechaHoraTour: '2026-03-20T09:00:00',
      cantidadTickets: 2,
      fechaCompra: '2026-03-15T10:30:00',
      estado: 'Confirmada',
    },
    {
      numeroReserva: 2,
      nombreAtraccion: 'Kyoto Imperial',
      fechaHoraTour: '2026-04-10T14:00:00',
      cantidadTickets: 1,
      fechaCompra: '2026-04-01T14:00:00',
      estado: 'Pendiente',
    },
    {
      numeroReserva: 3,
      nombreAtraccion: 'Machu Picchu Sagrado',
      fechaHoraTour: '2026-03-01T08:00:00',
      cantidadTickets: 3,
      fechaCompra: '2026-02-20T09:00:00',
      estado: 'Completada',
    },
  ];

  ngOnInit(): void {
    this.reservaService.getHistorial().subscribe({
      next: (data) => {
        this.reservas.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.reservas.set(this.mockReservas);
        this.loading.set(false);
      },
    });
  }

  getEstadoClass(estado: string): string {
    switch (estado.toLowerCase()) {
      case 'confirmada':
        return 'status--confirmed';
      case 'pendiente':
        return 'status--pending';
      case 'completada':
        return 'status--completed';
      case 'cancelada':
        return 'status--cancelled';
      default:
        return '';
    }
  }
}
