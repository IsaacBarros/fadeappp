export interface Profile {
  name: string;
  phone: string;
  email: string;
  photoUri?: string;
  createdAt: string;
}

export class ProfileModel {
  name: string;
  phone: string;
  email: string;
  photoUri?: string;
  createdAt: string;

  constructor(data: Partial<Profile>) {
    this.name = data.name || '';
    this.phone = data.phone || '';
    this.email = data.email || 'usuario@email.com';
    this.photoUri = data.photoUri;
    this.createdAt = data.createdAt || new Date().toISOString();
  }
}
