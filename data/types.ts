// Tipos para o banco de dados local

export interface Establishment {
  id: number;
  name: string;
  address: string;
  city: string;
  initial: string;
  phone: string;
  hours: string;
  description: string;
  hasImage: boolean;
  services?: Service[];
  professionals?: Professional[];
}

export interface Service {
  id: number;
  name: string;
  price: number;
  duration: number; // em minutos
  description: string;
}

export interface Professional {
  id: number;
  name: string;
  specialty: string;
  avatar?: string;
  rating: number;
  bio?: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
}

export interface Booking {
  id: string;
  establishmentId: number;
  professionalId: number;
  serviceId: number;
  clientName: string;
  clientPhone: string;
  date: Date;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: Date;
}
