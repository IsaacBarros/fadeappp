import { db } from '../database/db';
import { Professional } from '../models';

export class ProfessionalRepository {
  findAll(): Professional[] {
    return db.professionals.filter(prof => prof.isActive);
  }

  findById(id: number): Professional | undefined {
    return db.professionals.find(prof => prof.id === id && prof.isActive);
  }

  findByEstablishment(establishmentId: number): Professional[] {
    return db.professionals.filter(
      prof => prof.establishmentId === establishmentId && prof.isActive
    );
  }

  create(professional: Omit<Professional, 'id' | 'createdAt' | 'updatedAt'>): Professional {
    const newProfessional = new Professional({
      ...professional,
      id: db.professionals.length + 1,
    });
    db.professionals.push(newProfessional);
    return newProfessional;
  }

  update(id: number, data: Partial<Professional>): Professional | undefined {
    const index = db.professionals.findIndex(prof => prof.id === id);
    if (index === -1) return undefined;

    db.professionals[index] = new Professional({
      ...db.professionals[index],
      ...data,
      id,
      updatedAt: new Date(),
    });
    return db.professionals[index];
  }

  delete(id: number): boolean {
    const index = db.professionals.findIndex(prof => prof.id === id);
    if (index === -1) return false;
    
    // Soft delete
    db.professionals[index].isActive = false;
    db.professionals[index].updatedAt = new Date();
    return true;
  }
}

export const professionalRepository = new ProfessionalRepository();
