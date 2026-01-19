import { Establishment, Professional, Service, Client, Booking, Schedule } from '../models';

// Banco de dados fake em memória
class Database {
  establishments: Establishment[] = [];
  professionals: Professional[] = [];
  services: Service[] = [];
  clients: Client[] = [];
  bookings: Booking[] = [];
  schedules: Schedule[] = [];

  // IDs auto-incrementados
  private nextEstablishmentId = 1;
  private nextProfessionalId = 1;
  private nextServiceId = 1;
  private nextScheduleId = 1;
  private nextBookingId = 1;

  constructor() {
    this.seed();
  }

  private seed() {
    // Estabelecimentos
    this.establishments = [
      new Establishment({
        id: this.nextEstablishmentId++,
        name: 'Barbearia Premium',
        address: 'Av. Paulista, 1000 - Centro',
        city: 'São Paulo',
        phone: '(11) 98765-4321',
        hours: 'Seg-Sex: 9h-19h | Sáb: 9h-17h',
        description: 'Barbearia premium com profissionais experientes e ambiente moderno.',
      }),
      new Establishment({
        id: this.nextEstablishmentId++,
        name: 'Corte & Estilo',
        address: 'Rua da Consolação, 300',
        city: 'São Paulo',
        phone: '(11) 97654-3210',
        hours: 'Seg-Sáb: 8h-20h',
        description: 'Especialistas em cortes modernos e tratamentos capilares.',
      }),
      new Establishment({
        id: this.nextEstablishmentId++,
        name: 'Barbeiro Clássico',
        address: 'Rua Augusta, 500 - Centro',
        city: 'Rio de Janeiro',
        phone: '(21) 96543-2109',
        hours: 'Seg-Sex: 10h-18h',
        description: 'Tradição e qualidade em cortes clássicos.',
      }),
      new Establishment({
        id: this.nextEstablishmentId++,
        name: 'Barbearia do Zé',
        address: 'R. Paulino Fernandes, 29',
        city: 'São Paulo',
        phone: '(11) 95432-1098',
        hours: 'Ter-Dom: 9h-19h',
        description: 'Ambiente descontraído e atendimento de qualidade.',
      }),
      new Establishment({
        id: this.nextEstablishmentId++,
        name: 'Confraria da Barba Boa Viagem',
        address: 'Av. Boa Viagem, 1234',
        city: 'Recife',
        phone: '(81) 94321-0987',
        hours: 'Seg-Sáb: 10h-20h',
        description: 'Especialistas em barba e cuidados masculinos.',
      }),
    ];

    // Profissionais - cada estabelecimento tem seus próprios profissionais
    this.professionals = [
      // Barbearia Premium (id: 1)
      new Professional({
        id: this.nextProfessionalId++,
        establishmentId: 1,
        name: 'Carlos Silva',
        specialty: 'Especialista em cortes clássicos',
        bio: '10 anos de experiência em cortes tradicionais',
        rating: 4.8,
      }),
      new Professional({
        id: this.nextProfessionalId++,
        establishmentId: 1,
        name: 'João Santos',
        specialty: 'Expert em barba',
        bio: 'Especialista em barbas e degradês modernos',
        rating: 4.9,
      }),
      // Corte & Estilo (id: 2)
      new Professional({
        id: this.nextProfessionalId++,
        establishmentId: 2,
        name: 'Pedro Alves',
        specialty: 'Cortes modernos',
        bio: 'Criativo e atencioso com tendências atuais',
        rating: 4.7,
      }),
      new Professional({
        id: this.nextProfessionalId++,
        establishmentId: 2,
        name: 'Marina Costa',
        specialty: 'Coloração e tratamentos',
        bio: 'Especialista em colorações e químicas',
        rating: 4.9,
      }),
      // Barbeiro Clássico (id: 3)
      new Professional({
        id: this.nextProfessionalId++,
        establishmentId: 3,
        name: 'Roberto Costa',
        specialty: 'Mestre barbeiro',
        bio: '25 anos de tradição em cortes clássicos',
        rating: 5.0,
      }),
      // Barbearia do Zé (id: 4)
      new Professional({
        id: this.nextProfessionalId++,
        establishmentId: 4,
        name: 'José Ferreira',
        specialty: 'Cortes em geral',
        bio: 'Rápido e eficiente, atendimento de qualidade',
        rating: 4.6,
      }),
      new Professional({
        id: this.nextProfessionalId++,
        establishmentId: 4,
        name: 'Marcos Oliveira',
        specialty: 'Degradê e desenhos',
        bio: 'Especialista em degradês e desenhos artísticos',
        rating: 4.7,
      }),
      // Confraria da Barba (id: 5)
      new Professional({
        id: this.nextProfessionalId++,
        establishmentId: 5,
        name: 'André Lima',
        specialty: 'Expert em barba',
        bio: 'Apaixonado por barbas e cuidados masculinos',
        rating: 4.9,
      }),
      new Professional({
        id: this.nextProfessionalId++,
        establishmentId: 5,
        name: 'Lucas Oliveira',
        specialty: 'Cortes e tratamentos',
        bio: 'Atendimento personalizado e consultivo',
        rating: 4.8,
      }),
    ];

    // Serviços - específicos por estabelecimento
    this.services = [
      // Barbearia Premium (id: 1)
      new Service({ id: this.nextServiceId++, establishmentId: 1, name: 'Corte Masculino', price: 50, duration: 30, description: 'Corte tradicional ou moderno' }),
      new Service({ id: this.nextServiceId++, establishmentId: 1, name: 'Barba', price: 35, duration: 20, description: 'Aparar e modelar barba' }),
      new Service({ id: this.nextServiceId++, establishmentId: 1, name: 'Corte + Barba', price: 75, duration: 45, description: 'Pacote completo' }),
      new Service({ id: this.nextServiceId++, establishmentId: 1, name: 'Hidratação', price: 40, duration: 30, description: 'Tratamento capilar' }),
      
      // Corte & Estilo (id: 2)
      new Service({ id: this.nextServiceId++, establishmentId: 2, name: 'Corte Moderno', price: 60, duration: 40, description: 'Cortes contemporâneos' }),
      new Service({ id: this.nextServiceId++, establishmentId: 2, name: 'Platinado', price: 150, duration: 120, description: 'Descoloração completa' }),
      new Service({ id: this.nextServiceId++, establishmentId: 2, name: 'Barba Completa', price: 40, duration: 25, description: 'Barba com navalha' }),
      new Service({ id: this.nextServiceId++, establishmentId: 2, name: 'Luzes', price: 120, duration: 90, description: 'Mechas e luzes' }),
      
      // Barbeiro Clássico (id: 3)
      new Service({ id: this.nextServiceId++, establishmentId: 3, name: 'Corte Tradicional', price: 45, duration: 30, description: 'Corte clássico' }),
      new Service({ id: this.nextServiceId++, establishmentId: 3, name: 'Barba Tradicional', price: 30, duration: 20, description: 'Barba com navalha' }),
      
      // Barbearia do Zé (id: 4)
      new Service({ id: this.nextServiceId++, establishmentId: 4, name: 'Corte Simples', price: 40, duration: 25, description: 'Corte rápido' }),
      new Service({ id: this.nextServiceId++, establishmentId: 4, name: 'Degradê', price: 55, duration: 35, description: 'Degradê alto, médio ou baixo' }),
      new Service({ id: this.nextServiceId++, establishmentId: 4, name: 'Desenho', price: 20, duration: 15, description: 'Desenhos artísticos' }),
      
      // Confraria da Barba (id: 5)
      new Service({ id: this.nextServiceId++, establishmentId: 5, name: 'Barba Premium', price: 50, duration: 30, description: 'Barba com produtos premium' }),
      new Service({ id: this.nextServiceId++, establishmentId: 5, name: 'Corte Premium', price: 65, duration: 40, description: 'Corte especial' }),
      new Service({ id: this.nextServiceId++, establishmentId: 5, name: 'Pacote Completo', price: 100, duration: 60, description: 'Corte + Barba + Tratamento' }),
    ];

    // Horários padrão para todos os profissionais (segunda a sexta: 9h-18h, sábado: 9h-17h)
    this.professionals.forEach(prof => {
      // Segunda a Sexta (1-5)
      for (let day = 1; day <= 5; day++) {
        this.schedules.push(
          new Schedule({
            id: this.nextScheduleId++,
            professionalId: prof.id,
            dayOfWeek: day,
            startTime: '09:00',
            endTime: '18:00',
          })
        );
      }
      // Sábado (6)
      this.schedules.push(
        new Schedule({
          id: this.nextScheduleId++,
          professionalId: prof.id,
          dayOfWeek: 6,
          startTime: '09:00',
          endTime: '17:00',
        })
      );
    });

    // Bookings de teste para o cliente "Isaac"
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    this.bookings = [
      new Booking({
        id: this.getNextBookingId(),
        establishmentId: 1,
        professionalId: 1,
        serviceId: 1,
        clientId: '',
        clientName: 'Isaac',
        clientPhone: '(11) 99999-9999',
        date: tomorrow,
        time: '10:00',
        status: 'confirmed',
        notes: 'Serviços: Corte Premium',
      }),
      new Booking({
        id: this.getNextBookingId(),
        establishmentId: 2,
        professionalId: 4,
        serviceId: 6,
        clientId: '',
        clientName: 'Isaac',
        clientPhone: '(11) 99999-9999',
        date: nextWeek,
        time: '14:00',
        status: 'confirmed',
        notes: 'Serviços: Corte + Barba',
      }),
    ];
  }

  // Métodos auxiliares para debug
  reset() {
    this.establishments = [];
    this.professionals = [];
    this.services = [];
    this.clients = [];
    this.bookings = [];
    this.schedules = [];
    this.nextEstablishmentId = 1;
    this.nextProfessionalId = 1;
    this.nextServiceId = 1;
    this.nextScheduleId = 1;
    this.nextBookingId = 1;
    this.seed();
  }

  getNextBookingId(): string {
    return `BK${this.nextBookingId++}`;
  }
}

// Singleton
export const db = new Database();
