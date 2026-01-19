import { Professional } from '../models/Professional';
import { Service } from '../models/Service';

export interface EstablishmentDTO {
  id: number;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  description: string;
  initial: string; // primeira letra ou emoji para o avatar
}

export interface EstablishmentDetailDTO extends EstablishmentDTO {
  professionals: ProfessionalDTO[];
  services: ServiceDTO[];
}

export interface ProfessionalDTO {
  id: number;
  name: string;
  specialty: string;
  bio: string;
  rating: number;
  avatar?: string;
}

export interface ServiceDTO {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: number;
}

export interface CreateBookingDTO {
  establishmentId: number;
  professionalId: number;
  serviceId: number;
  clientName: string;
  clientPhone: string;
  date: string; // ISO format
  time: string;
  notes?: string;
}

export interface BookingDTO {
  id: string;
  establishmentName: string;
  professionalName: string;
  serviceName: string;
  clientName: string;
  clientPhone: string;
  date: string;
  time: string;
  status: string;
  price: number;
}

export interface AvailableTimeSlotDTO {
  time: string;
  isAvailable: boolean;
}
