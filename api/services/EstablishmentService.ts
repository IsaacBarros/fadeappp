import { establishmentRepository, professionalRepository, serviceRepository } from '../repositories';
import { EstablishmentDTO, EstablishmentDetailDTO, ProfessionalDTO, ServiceDTO } from '../dtos/EstablishmentDTO';

export class EstablishmentService {
  getAllEstablishments(): EstablishmentDTO[] {
    const establishments = establishmentRepository.findAll();
    return establishments.map(est => ({
      id: est.id,
      name: est.name,
      address: est.address,
      city: est.city,
      phone: est.phone,
      hours: est.hours,
      description: est.description,
      initial: this.getInitial(est.name),
    }));
  }

  getEstablishmentById(id: number): EstablishmentDetailDTO | null {
    const establishment = establishmentRepository.findById(id);
    if (!establishment) return null;

    const professionals = professionalRepository.findByEstablishment(id);
    const services = serviceRepository.findByEstablishment(id);

    return {
      id: establishment.id,
      name: establishment.name,
      address: establishment.address,
      city: establishment.city,
      phone: establishment.phone,
      hours: establishment.hours,
      description: establishment.description,
      initial: this.getInitial(establishment.name),
      professionals: professionals.map(prof => ({
        id: prof.id,
        name: prof.name,
        specialty: prof.specialty,
        bio: prof.bio,
        rating: prof.rating,
        avatar: prof.avatar,
      })),
      services: services.map(service => ({
        id: service.id,
        name: service.name,
        description: service.description,
        price: service.price,
        duration: service.duration,
      })),
    };
  }

  searchEstablishments(query: string): EstablishmentDTO[] {
    const establishments = establishmentRepository.search(query);
    return establishments.map(est => ({
      id: est.id,
      name: est.name,
      address: est.address,
      city: est.city,
      phone: est.phone,
      hours: est.hours,
      description: est.description,
      initial: this.getInitial(est.name),
    }));
  }

  getEstablishmentsByCity(city: string): EstablishmentDTO[] {
    const establishments = establishmentRepository.findByCity(city);
    return establishments.map(est => ({
      id: est.id,
      name: est.name,
      address: est.address,
      city: est.city,
      phone: est.phone,
      hours: est.hours,
      description: est.description,
      initial: this.getInitial(est.name),
    }));
  }

  private getInitial(name: string): string {
    // Se tiver emoji/ícone especial, retorna ele
    const specialChars: { [key: string]: string } = {
      'Premium': '🏆',
      'Barba': '💈',
      'Confraria': '👔',
    };

    for (const [key, emoji] of Object.entries(specialChars)) {
      if (name.includes(key)) return emoji;
    }

    // Caso contrário, retorna a primeira letra
    return name.charAt(0).toUpperCase();
  }
}

export const establishmentService = new EstablishmentService();
