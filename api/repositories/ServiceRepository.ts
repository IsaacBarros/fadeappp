import { db } from '../database/db';
import { Service } from '../models';

export class ServiceRepository {
  findAll(): Service[] {
    return db.services.filter(service => service.isActive);
  }

  findById(id: number): Service | undefined {
    return db.services.find(service => service.id === id && service.isActive);
  }

  findByEstablishment(establishmentId: number): Service[] {
    return db.services.filter(
      service => service.establishmentId === establishmentId && service.isActive
    );
  }

  create(service: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>): Service {
    const newService = new Service({
      ...service,
      id: db.services.length + 1,
    });
    db.services.push(newService);
    return newService;
  }

  update(id: number, data: Partial<Service>): Service | undefined {
    const index = db.services.findIndex(service => service.id === id);
    if (index === -1) return undefined;

    db.services[index] = new Service({
      ...db.services[index],
      ...data,
      id,
      updatedAt: new Date(),
    });
    return db.services[index];
  }

  delete(id: number): boolean {
    const index = db.services.findIndex(service => service.id === id);
    if (index === -1) return false;
    
    // Soft delete
    db.services[index].isActive = false;
    db.services[index].updatedAt = new Date();
    return true;
  }
}

export const serviceRepository = new ServiceRepository();
