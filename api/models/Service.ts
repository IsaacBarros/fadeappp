export class Service {
  id: number;
  establishmentId: number;
  name: string;
  description: string;
  price: number;
  duration: number; // em minutos
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(data: Partial<Service>) {
    this.id = data.id || 0;
    this.establishmentId = data.establishmentId || 0;
    this.name = data.name || '';
    this.description = data.description || '';
    this.price = data.price || 0;
    this.duration = data.duration || 0;
    this.isActive = data.isActive ?? true;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }
}
