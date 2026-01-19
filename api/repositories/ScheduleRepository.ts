import { db } from '../database/db';
import { Schedule } from '../models';

export class ScheduleRepository {
  findByProfessional(professionalId: number): Schedule[] {
    return db.schedules.filter(
      schedule => schedule.professionalId === professionalId && schedule.isActive
    );
  }

  findByProfessionalAndDay(professionalId: number, dayOfWeek: number): Schedule | undefined {
    return db.schedules.find(
      schedule =>
        schedule.professionalId === professionalId &&
        schedule.dayOfWeek === dayOfWeek &&
        schedule.isActive
    );
  }

  create(schedule: Omit<Schedule, 'id' | 'createdAt' | 'updatedAt'>): Schedule {
    const newSchedule = new Schedule({
      ...schedule,
      id: db.schedules.length + 1,
    });
    db.schedules.push(newSchedule);
    return newSchedule;
  }

  update(id: number, data: Partial<Schedule>): Schedule | undefined {
    const index = db.schedules.findIndex(schedule => schedule.id === id);
    if (index === -1) return undefined;

    db.schedules[index] = new Schedule({
      ...db.schedules[index],
      ...data,
      id,
      updatedAt: new Date(),
    });
    return db.schedules[index];
  }

  delete(id: number): boolean {
    const index = db.schedules.findIndex(schedule => schedule.id === id);
    if (index === -1) return false;
    
    db.schedules[index].isActive = false;
    db.schedules[index].updatedAt = new Date();
    return true;
  }
}

export const scheduleRepository = new ScheduleRepository();
