import { Establishment } from './types';

export const establishments: Establishment[] = [
  {
    id: 1,
    name: 'Barbearia Premium',
    address: 'Av. Paulista, 1000 - Centro',
    city: 'São Paulo',
    initial: '🏆',
    phone: '(11) 98765-4321',
    hours: 'Seg-Sex: 9h-19h | Sáb: 9h-17h',
    description: 'Barbearia premium com profissionais experientes e ambiente moderno.',
    hasImage: false,
    services: [
      {
        id: 1,
        name: 'Corte Masculino',
        price: 50,
        duration: 30,
        description: 'Corte tradicional ou moderno com acabamento profissional',
      },
      {
        id: 2,
        name: 'Barba',
        price: 35,
        duration: 20,
        description: 'Aparar e modelar a barba com navalha',
      },
      {
        id: 3,
        name: 'Corte + Barba',
        price: 75,
        duration: 45,
        description: 'Pacote completo com corte e barba',
      },
      {
        id: 4,
        name: 'Hidratação',
        price: 40,
        duration: 30,
        description: 'Tratamento capilar com hidratação profunda',
      },
    ],
    professionals: [
      {
        id: 1,
        name: 'Carlos Silva',
        specialty: 'Especialista em cortes clássicos',
        rating: 4.8,
        bio: '10 anos de experiência',
      },
      {
        id: 2,
        name: 'João Santos',
        specialty: 'Expert em barba',
        rating: 4.9,
        bio: 'Especialista em barbas e degradês',
      },
    ],
  },
  {
    id: 2,
    name: 'Corte & Estilo',
    address: 'Rua da Consolação, 300',
    city: 'São Paulo',
    initial: 'C',
    phone: '(11) 97654-3210',
    hours: 'Seg-Sáb: 8h-20h',
    description: 'Especialistas em cortes modernos e tratamentos capilares.',
    hasImage: false,
    services: [
      {
        id: 1,
        name: 'Corte Moderno',
        price: 60,
        duration: 40,
        description: 'Cortes contemporâneos e estilosos',
      },
      {
        id: 2,
        name: 'Platinado',
        price: 150,
        duration: 120,
        description: 'Descoloração completa',
      },
      {
        id: 3,
        name: 'Barba Completa',
        price: 40,
        duration: 25,
        description: 'Barba feita com navalha e acabamento',
      },
    ],
    professionals: [
      {
        id: 3,
        name: 'Pedro Alves',
        specialty: 'Cortes modernos',
        rating: 4.7,
        bio: 'Criativo e atencioso',
      },
    ],
  },
  {
    id: 3,
    name: 'Barbeiro Clássico',
    address: 'Rua Augusta, 500 - Centro',
    city: 'Rio de Janeiro',
    initial: 'B',
    phone: '(21) 96543-2109',
    hours: 'Seg-Sex: 10h-18h',
    description: 'Tradição e qualidade em cortes clássicos.',
    hasImage: false,
    services: [
      {
        id: 1,
        name: 'Corte Tradicional',
        price: 45,
        duration: 30,
        description: 'Corte clássico atemporal',
      },
      {
        id: 2,
        name: 'Barba Tradicional',
        price: 30,
        duration: 20,
        description: 'Barba feita com navalha tradicional',
      },
    ],
    professionals: [
      {
        id: 4,
        name: 'Roberto Costa',
        specialty: 'Mestre barbeiro',
        rating: 5.0,
        bio: '25 anos de tradição',
      },
    ],
  },
  {
    id: 4,
    name: 'Barbearia do Zé',
    address: 'R. Paulino Fernandes, 29',
    city: 'São Paulo',
    initial: 'D',
    phone: '(11) 95432-1098',
    hours: 'Ter-Dom: 9h-19h',
    description: 'Ambiente descontraído e atendimento de qualidade.',
    hasImage: false,
    services: [
      {
        id: 1,
        name: 'Corte Simples',
        price: 40,
        duration: 25,
        description: 'Corte rápido e bem feito',
      },
      {
        id: 2,
        name: 'Degradê',
        price: 55,
        duration: 35,
        description: 'Degradê alto, médio ou baixo',
      },
    ],
    professionals: [
      {
        id: 5,
        name: 'José Ferreira',
        specialty: 'Cortes em geral',
        rating: 4.6,
        bio: 'Rápido e eficiente',
      },
    ],
  },
  {
    id: 5,
    name: 'Confraria da Barba Boa Viagem',
    address: 'Av. Boa Viagem, 1234',
    city: 'Recife',
    initial: 'C',
    phone: '(81) 94321-0987',
    hours: 'Seg-Sáb: 10h-20h',
    description: 'Especialistas em barba e cuidados masculinos.',
    hasImage: false,
    services: [
      {
        id: 1,
        name: 'Barba Premium',
        price: 50,
        duration: 30,
        description: 'Barba feita com produtos premium',
      },
      {
        id: 2,
        name: 'Corte Premium',
        price: 65,
        duration: 40,
        description: 'Corte com acabamento especial',
      },
      {
        id: 3,
        name: 'Pacote Completo',
        price: 100,
        duration: 60,
        description: 'Corte + Barba + Tratamento',
      },
    ],
    professionals: [
      {
        id: 6,
        name: 'André Lima',
        specialty: 'Expert em barba',
        rating: 4.9,
        bio: 'Apaixonado por barbas',
      },
      {
        id: 7,
        name: 'Lucas Oliveira',
        specialty: 'Cortes e tratamentos',
        rating: 4.8,
        bio: 'Atendimento personalizado',
      },
    ],
  },
];

// Funções auxiliares para buscar dados
export const getEstablishmentById = (id: number): Establishment | undefined => {
  return establishments.find(est => est.id === id);
};

export const searchEstablishments = (query: string): Establishment[] => {
  const lowerQuery = query.toLowerCase();
  return establishments.filter(
    est =>
      est.name.toLowerCase().includes(lowerQuery) ||
      est.address.toLowerCase().includes(lowerQuery) ||
      est.city.toLowerCase().includes(lowerQuery)
  );
};

export const getEstablishmentsByCity = (city: string): Establishment[] => {
  return establishments.filter(est => est.city === city);
};
