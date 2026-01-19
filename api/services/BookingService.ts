import { bookingRepository, scheduleRepository, professionalRepository, establishmentRepository, serviceRepository } from '../repositories';
import { CreateBookingDTO, BookingDTO, AvailableTimeSlotDTO } from '../dtos/EstablishmentDTO';
import { Booking } from '../models';

export class BookingService {
  createBooking(data: CreateBookingDTO): BookingDTO | null {
    // Validações
    const establishment = establishmentRepository.findById(data.establishmentId);
    const professional = professionalRepository.findById(data.professionalId);
    const service = serviceRepository.findById(data.serviceId);

    if (!establishment || !professional || !service) {
      return null;
    }

    // Verificar se o profissional pertence ao estabelecimento
    if (professional.establishmentId !== data.establishmentId) {
      return null;
    }

    // Verificar se o serviço pertence ao estabelecimento
    if (service.establishmentId !== data.establishmentId) {
      return null;
    }

    // Criar agendamento
    const booking = bookingRepository.create({
      establishmentId: data.establishmentId,
      professionalId: data.professionalId,
      serviceId: data.serviceId,
      clientId: '', // Pode adicionar lógica de cliente depois
      clientName: data.clientName,
      clientPhone: data.clientPhone,
      date: new Date(data.date),
      time: data.time,
      status: 'confirmed',
      notes: data.notes,
    });

    return {
      id: booking.id,
      establishmentName: establishment.name,
      professionalName: professional.name,
      serviceName: service.name,
      clientName: booking.clientName,
      clientPhone: booking.clientPhone,
      date: booking.date.toISOString(),
      time: booking.time,
      status: booking.status,
      price: service.price,
    };
  }

  getBookingsByClient(clientPhone: string): BookingDTO[] {
    console.log('[BookingService] getBookingsByClient:', clientPhone);
    const bookings = bookingRepository.findByClient(clientPhone);
    console.log('[BookingService] Bookings encontrados:', bookings.length);
    bookings.forEach(b => {
      console.log('[BookingService] Booking:', {
        id: b.id,
        clientPhone: b.clientPhone,
        date: b.date,
        status: b.status
      });
    });
    return this.mapBookingsToDTOs(bookings);
  }

  getUpcomingBookings(): BookingDTO[] {
    const bookings = bookingRepository.findUpcoming();
    return this.mapBookingsToDTOs(bookings);
  }

  getAllBookings(): BookingDTO[] {
    const bookings = bookingRepository.findAll();
    return this.mapBookingsToDTOs(bookings);
  }

  getAvailableTimeSlots(professionalId: number, date: Date): AvailableTimeSlotDTO[] {
    const dayOfWeek = date.getDay();
    const schedule = scheduleRepository.findByProfessionalAndDay(professionalId, dayOfWeek);

    if (!schedule) {
      return [];
    }

    // Gerar slots de 30 em 30 minutos
    const slots: AvailableTimeSlotDTO[] = [];
    const [startHour, startMin] = schedule.startTime.split(':').map(Number);
    const [endHour, endMin] = schedule.endTime.split(':').map(Number);

    let currentHour = startHour;
    let currentMin = startMin;

    // Buscar agendamentos existentes para este profissional nesta data
    const existingBookings = bookingRepository.findByProfessionalAndDate(professionalId, date);
    const bookedTimes = existingBookings.map(b => b.time);

    while (currentHour < endHour || (currentHour === endHour && currentMin < endMin)) {
      const timeStr = `${String(currentHour).padStart(2, '0')}:${String(currentMin).padStart(2, '0')}`;
      
      slots.push({
        time: timeStr,
        isAvailable: !bookedTimes.includes(timeStr),
      });

      // Incrementar 30 minutos
      currentMin += 30;
      if (currentMin >= 60) {
        currentMin = 0;
        currentHour++;
      }
    }

    return slots;
  }

  cancelBooking(bookingId: string): boolean {
    const booking = bookingRepository.findById(bookingId);
    if (!booking) return false;

    bookingRepository.updateStatus(bookingId, 'cancelled');
    return true;
  }

  private mapBookingsToDTOs(bookings: Booking[]): BookingDTO[] {
    return bookings.map(booking => {
      const establishment = establishmentRepository.findById(booking.establishmentId);
      const professional = professionalRepository.findById(booking.professionalId);
      const service = serviceRepository.findById(booking.serviceId);

      return {
        id: booking.id,
        establishmentName: establishment?.name || 'Desconhecido',
        professionalName: professional?.name || 'Desconhecido',
        serviceName: service?.name || 'Desconhecido',
        clientName: booking.clientName,
        clientPhone: booking.clientPhone,
        date: booking.date.toISOString(),
        time: booking.time,
        status: booking.status,
        price: service?.price || 0,
      };
    });
  }
}

export const bookingService = new BookingService();
