import { Client } from './types';

// Banco de dados local de clientes (mock)
// Em produção, isso viria do Firebase/Firestore
export const clients: Client[] = [];

// Funções auxiliares para gerenciar clientes
export const addClient = (client: Client): void => {
  clients.push(client);
};

export const getClientByEmail = (email: string): Client | undefined => {
  return clients.find(client => client.email === email);
};

export const updateClient = (id: string, updates: Partial<Client>): boolean => {
  const index = clients.findIndex(client => client.id === id);
  if (index !== -1) {
    clients[index] = { ...clients[index], ...updates };
    return true;
  }
  return false;
};

export const deleteClient = (id: string): boolean => {
  const index = clients.findIndex(client => client.id === id);
  if (index !== -1) {
    clients.splice(index, 1);
    return true;
  }
  return false;
};
