# 🏗️ Arquitetura do Aplicativo CortaAI

## 📂 Estrutura de Pastas

```
cortaai/
├── api/                    # Fake API (Banco de dados relacional em memória)
│   ├── models/            # Entidades do domínio
│   ├── dtos/              # Data Transfer Objects
│   ├── repositories/      # Camada de acesso aos dados
│   ├── services/          # Lógica de negócio
│   └── database/          # Banco em memória
├── app/                   # Telas do aplicativo (Expo Router)
│   ├── (tabs)/           # Navegação com tabs
│   ├── auth/             # Telas de autenticação
│   ├── booking/          # Fluxo de agendamento
│   ├── establishment/    # Detalhes do estabelecimento
│   └── profile/          # Perfil do usuário
├── components/           # Componentes reutilizáveis
├── constants/            # Constantes (tema, cores, etc)
└── data/                 # DEPRECATED - usar api/ no lugar

## 🔗 Relacionamentos do Banco de Dados

### Entidades:

1. **Establishment** (Estabelecimento)
   - id, name, address, city, phone, hours, description

2. **Professional** (Profissional)
   - id, establishmentId, name, specialty, bio, rating

3. **Service** (Serviço)
   - id, establishmentId, name, description, price, duration

4. **Schedule** (Horário de Trabalho)
   - id, professionalId, dayOfWeek, startTime, endTime

5. **Booking** (Agendamento)
   - id, establishmentId, professionalId, serviceId, clientName, clientPhone, date, time, status

6. **Client** (Cliente)
   - id, name, email, phone

### Relacionamentos:

```
Establishment (1) ──→ (N) Professional
Establishment (1) ──→ (N) Service
Professional (1) ──→ (N) Schedule
Booking (N) ──→ (1) Establishment
Booking (N) ──→ (1) Professional
Booking (N) ──→ (1) Service
```

## 🚀 Como Usar a API

### 1. Buscar Estabelecimentos

```typescript
import { establishmentService } from '@/api';

// Todos os estabelecimentos
const establishments = establishmentService.getAllEstablishments();

// Buscar por ID (com profissionais e serviços)
const establishment = establishmentService.getEstablishmentById(1);

// Buscar por texto
const results = establishmentService.searchEstablishments('barbearia');

// Buscar por cidade
const cityResults = establishmentService.getEstablishmentsByCity('São Paulo');
```

### 2. Criar Agendamento

```typescript
import { bookingService } from '@/api';

const booking = bookingService.createBooking({
  establishmentId: 1,
  professionalId: 2,
  serviceId: 3,
  clientName: 'João Silva',
  clientPhone: '(11) 98765-4321',
  date: '2026-01-20',
  time: '14:00',
  notes: 'Preferência por tesoura',
});
```

### 3. Verificar Horários Disponíveis

```typescript
import { bookingService } from '@/api';

const date = new Date('2026-01-20');
const slots = bookingService.getAvailableTimeSlots(professionalId, date);

// Retorna: [{ time: '09:00', isAvailable: true }, ...]
```

### 4. Repositórios Diretos (Para operações avançadas)

```typescript
import { 
  establishmentRepository, 
  professionalRepository,
  serviceRepository,
  bookingRepository 
} from '@/api/repositories';

// Profissionais de um estabelecimento
const professionals = professionalRepository.findByEstablishment(1);

// Serviços de um estabelecimento
const services = serviceRepository.findByEstablishment(1);

// Agendamentos de um cliente
const bookings = bookingRepository.findByClient('(11) 98765-4321');
```

## 📱 Fluxo de Navegação

### Agendamento Completo:

1. **Home (index.tsx)** 
   - Lista estabelecimentos
   - Busca por nome/endereço
   
2. **Establishment Details ([id].tsx)**
   - Mostra detalhes do estabelecimento
   - Formulário com nome e telefone do cliente
   
3. **Services Selection (booking/services.tsx)**
   - Lista serviços DO estabelecimento específico
   - Seleção múltipla
   - Calcula total
   
4. **Professional Selection (booking/select-professional.tsx)**
   - Lista profissionais DO estabelecimento específico
   - Opção "sem preferência"
   
5. **Date/Time Selection (booking/select-datetime.tsx)**
   - Calendário
   - Horários disponíveis (baseado no Schedule do profissional)
   
6. **Confirmation**
   - Resumo do agendamento
   - Confirmação final

## 🎨 Design System

Localizado em `constants/theme.ts`:

```typescript
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';

// Cores principais
Colors.primary      // Verde limão neon (#B4FF39)
Colors.background   // Preto
Colors.surface      // Cinza escuro
Colors.textPrimary  // Branco

// Espaçamento
Spacing.xs, sm, md, lg, xl, xxl

// Bordas arredondadas
BorderRadius.sm, md, lg, round

// Tipografia
Typography.h1, h2, h3, body, bodyBold, caption, small

// Sombras
Shadows.green       // Sombra verde neon
```

## ⚠️ Importante

### Dados Mockados vs API

- ❌ **NÃO** defina dados mockados dentro dos componentes
- ✅ **USE** sempre a API através dos services
- ✅ Os dados são **relacionais** - cada estabelecimento tem seus próprios profissionais e serviços

### Exemplo INCORRETO:
```typescript
// ❌ Não faça isso
const professionals = [
  { id: 1, name: 'João' },
  { id: 2, name: 'Maria' }
];
```

### Exemplo CORRETO:
```typescript
// ✅ Faça isso
const establishment = establishmentService.getEstablishmentById(establishmentId);
const professionals = establishment?.professionals || [];
```

## 🔧 Adicionar Novos Dados

Para adicionar novos estabelecimentos, profissionais ou serviços, edite:
`api/database/db.ts` no método `seed()`

Exemplo:
```typescript
// Adicionar novo estabelecimento
new Establishment({
  id: this.nextEstablishmentId++,
  name: 'Nova Barbearia',
  address: 'Rua X, 123',
  city: 'São Paulo',
  // ...
}),

// Adicionar profissional para o estabelecimento ID 6
new Professional({
  id: this.nextProfessionalId++,
  establishmentId: 6,  // ← ID do estabelecimento
  name: 'Carlos Mendes',
  // ...
}),
```

## 🐛 Debug

Para resetar o banco de dados:
```typescript
import { db } from '@/api';
db.reset();
```

Para ver todos os dados:
```typescript
import { db } from '@/api';
console.log('Establishments:', db.establishments);
console.log('Professionals:', db.professionals);
console.log('Services:', db.services);
console.log('Bookings:', db.bookings);
```

## 📝 Próximos Passos

1. ✅ Estrutura de API fake criada
2. ✅ Dados relacionais implementados
3. ✅ Services refatorados
4. ⏳ Implementar select-datetime com horários reais
5. ⏳ Implementar tela de confirmação
6. ⏳ Integrar com Firebase (quando necessário)
7. ⏳ Adicionar persistência local (AsyncStorage)
