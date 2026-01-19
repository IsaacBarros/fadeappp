// Exportações centralizadas do banco de dados local

// Types
export * from './types';

// Establishments
export {
  establishments,
  getEstablishmentById,
  searchEstablishments,
  getEstablishmentsByCity,
} from './establishments';

// Clients
export {
  clients,
  addClient,
  getClientByEmail,
  updateClient,
  deleteClient,
} from './clients';

// Bookings
export {
  bookings,
  addBooking,
  getBookingById,
  getBookingsByClient,
  getBookingsByEstablishment,
  updateBookingStatus,
  cancelBooking,
  getPendingBookings,
  getUpcomingBookings,
} from './bookings';
