export interface Reserva {
  numeroReserva: number;
  nombreAtraccion: string;
  fechaHoraTour: string;
  cantidadTickets: number;
  fechaCompra: string;
  estado: string;
}

export interface ReservaCreate {
  disponibilidadId: number;
  cantidadTickets: number;
}
