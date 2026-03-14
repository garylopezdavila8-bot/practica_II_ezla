import { Injectable } from '@nestjs/common';
import { Hospital } from './entities/hospital.entity';

@Injectable()
export class HospitalesService {
  private hospitales: Hospital[] = [];
  private nextId = 1;

  findAll() { return this.hospitales; }

  findOne(id: number) { return this.hospitales.find(h => h.id === id); }

  create(dto: Omit<Hospital, 'id'>) {
    const nuevo = { id: this.nextId++, ...dto };
    this.hospitales.push(nuevo);
    return nuevo;
  }

  update(id: number, dto: Partial<Hospital>) {
    const index = this.hospitales.findIndex(h => h.id === id);
    if (index === -1) return null;
    this.hospitales[index] = { ...this.hospitales[index], ...dto };
    return this.hospitales[index];
  }

  remove(id: number) {
    const index = this.hospitales.findIndex(h => h.id === id);
    if (index === -1) return false;
    this.hospitales.splice(index, 1);
    return true;
  }
}