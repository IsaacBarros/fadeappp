export class Establishment {
  id: number;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(data: Partial<Establishment>) {
    this.id = data.id || 0;
    this.name = data.name || '';
    this.address = data.address || '';
    this.city = data.city || '';
    this.phone = data.phone || '';
    this.hours = data.hours || '';
    this.description = data.description || '';
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }
}
