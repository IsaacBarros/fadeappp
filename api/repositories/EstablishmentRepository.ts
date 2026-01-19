import { db } from '../database/db';
import { Establishment } from '../models';

export class EstablishmentRepository {
  findAll(): Establishment[] {
    return db.establishments;
  }

  findById(id: number): Establishment | undefined {
    return db.establishments.find(est => est.id === id);
  }

  findByCity(city: string): Establishment[] {
    return db.establishments.filter(est => est.city.toLowerCase() === city.toLowerCase());
  }

  search(query: string): Establishment[] {
    const lowerQuery = query.toLowerCase();
    return db.establishments.filter(
      est =>
        est.name.toLowerCase().includes(lowerQuery) ||
        est.address.toLowerCase().includes(lowerQuery) ||
        est.city.toLowerCase().includes(lowerQuery) ||
        est.description.toLowerCase().includes(lowerQuery)
    );
  }

  create(establishment: Omit<Establishment, 'id' | 'createdAt' | 'updatedAt'>): Establishment {
    const newEstablishment = new Establishment({
      ...establishment,
      id: db.establishments.length + 1,
    });
    db.establishments.push(newEstablishment);
    return newEstablishment;
  }

  update(id: number, data: Partial<Establishment>): Establishment | undefined {
    const index = db.establishments.findIndex(est => est.id === id);
    if (index === -1) return undefined;

    db.establishments[index] = new Establishment({
      ...db.establishments[index],
      ...data,
      id,
      updatedAt: new Date(),
    });
    return db.establishments[index];
  }

  delete(id: number): boolean {
    const index = db.establishments.findIndex(est => est.id === id);
    if (index === -1) return false;
    
    db.establishments.splice(index, 1);
    return true;
  }
}

export const establishmentRepository = new EstablishmentRepository();
