export class Professional {
  id: number;
  establishmentId: number;
  name: string;
  specialty: string;
  bio: string;
  rating: number;
  avatar?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(data: Partial<Professional>) {
    this.id = data.id || 0;
    this.establishmentId = data.establishmentId || 0;
    this.name = data.name || '';
    this.specialty = data.specialty || '';
    this.bio = data.bio || '';
    this.rating = data.rating || 0;
    this.avatar = data.avatar;
    this.isActive = data.isActive ?? true;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }
}
