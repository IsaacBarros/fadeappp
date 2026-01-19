import { Booking } from './types';

// Banco de dados local de agendamentos (mock)
// Em produção, isso viria do Firebase/Firestore
export const bookings: Booking[] = [];

// Funções auxiliares para gerenciar agendamentos
export const addBooking = (booking: Booking): void => {
  bookings.push(booking);
};

export const getBookingById = (id: string): Booking | undefined => {
  return bookings.find(booking => booking.id === id);
};

export const getBookingsByClient = (clientPhone: string): Booking[] => {
  return bookings.filter(booking => booking.clientPhone === clientPhone);
};

export const getBookingsByEstablishment = (establishmentId: number): Booking[] => {
  return bookings.filter(booking => booking.establishmentId === establishmentId);
};

export const updateBookingStatus = (
  id: string,
  status: Booking['status']
): boolean => {
  const index = bookings.findIndex(booking => booking.id === id);
  if (index !== -1) {
    bookings[index].status = status;
    return true;
  }
  return false;
};

export const cancelBooking = (id: string): boolean => {
  return updateBookingStatus(id, 'cancelled');
};

export const getPendingBookings = (): Booking[] => {
  return bookings.filter(booking => booking.status === 'pending');
};

export const getUpcomingBookings = (): Booking[] => {
  const now = new Date();
  return bookings.filter(
    booking =>
      booking.date >= now &&
      (booking.status === 'pending' || booking.status === 'confirmed')
  );
};
