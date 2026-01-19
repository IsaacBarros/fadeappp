export class Schedule {
  id: number;
  professionalId: number;
  dayOfWeek: number; // 0-6 (domingo a sábado)
  startTime: string; // formato HH:mm
  endTime: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(data: Partial<Schedule>) {
    this.id = data.id || 0;
    this.professionalId = data.professionalId || 0;
    this.dayOfWeek = data.dayOfWeek || 0;
    this.startTime = data.startTime || '';
    this.endTime = data.endTime || '';
    this.isActive = data.isActive ?? true;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }
}
