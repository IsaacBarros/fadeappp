import { db } from '../database/db';
import { Booking, BookingStatus } from '../models';

export class BookingRepository {
  findAll(): Booking[] {
    return db.bookings;
  }

  findById(id: string): Booking | undefined {
    return db.bookings.find(booking => booking.id === id);
  }

  findByClient(clientPhone: string): Booking[] {
    // Normalizar telefone removendo formatação
    const normalizedPhone = clientPhone.replace(/\D/g, '');
    console.log('[BookingRepository] Buscando por telefone:', clientPhone);
    console.log('[BookingRepository] Telefone normalizado:', normalizedPhone);
    console.log('[BookingRepository] Total de bookings:', db.bookings.length);
    
    const result = db.bookings.filter(booking => {
      const bookingPhone = booking.clientPhone.replace(/\D/g, '');
      const match = bookingPhone === normalizedPhone;
      console.log('[BookingRepository] Comparando:', bookingPhone, '===', normalizedPhone, '→', match);
      return match;
    });
    
    console.log('[BookingRepository] Bookings encontrados:', result.length);
    return result;
  }

  findByEstablishment(establishmentId: number): Booking[] {
    return db.bookings.filter(booking => booking.establishmentId === establishmentId);
  }

  findByProfessional(professionalId: number): Booking[] {
    return db.bookings.filter(booking => booking.professionalId === professionalId);
  }

  findByProfessionalAndDate(professionalId: number, date: Date): Booking[] {
    const dateStr = date.toISOString().split('T')[0];
    return db.bookings.filter(booking => {
      const bookingDateStr = booking.date.toISOString().split('T')[0];
      return booking.professionalId === professionalId && bookingDateStr === dateStr;
    });
  }

  findUpcoming(): Booking[] {
    const now = new Date();
    now.setHours(0, 0, 0, 0); // Zerar horário para comparar apenas data
    return db.bookings.filter(booking => {
      const bookingDate = new Date(booking.date);
      bookingDate.setHours(0, 0, 0, 0);
      return (
        bookingDate >= now &&
        (booking.status === 'pending' || booking.status === 'confirmed')
      );
    });
  }

  create(booking: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>): Booking {
    const newBooking = new Booking({
      ...booking,
      id: db.getNextBookingId(),
    });
    db.bookings.push(newBooking);
    return newBooking;
  }

  updateStatus(id: string, status: BookingStatus): Booking | undefined {
    const index = db.bookings.findIndex(booking => booking.id === id);
    if (index === -1) return undefined;

    db.bookings[index].status = status;
    db.bookings[index].updatedAt = new Date();
    return db.bookings[index];
  }

  delete(id: string): boolean {
    const index = db.bookings.findIndex(booking => booking.id === id);
    if (index === -1) return false;
    
    db.bookings.splice(index, 1);
    return true;
  }
}

export const bookingRepository = new BookingRepository();
