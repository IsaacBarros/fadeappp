export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export class Booking {
  id: string;
  establishmentId: number;
  professionalId: number;
  serviceId: number;
  clientId: string;
  clientName: string;
  clientPhone: string;
  date: Date;
  time: string;
  status: BookingStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(data: Partial<Booking>) {
    this.id = data.id || '';
    this.establishmentId = data.establishmentId || 0;
    this.professionalId = data.professionalId || 0;
    this.serviceId = data.serviceId || 0;
    this.clientId = data.clientId || '';
    this.clientName = data.clientName || '';
    this.clientPhone = data.clientPhone || '';
    this.date = data.date || new Date();
    this.time = data.time || '';
    this.status = data.status || 'pending';
    this.notes = data.notes;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }
}
