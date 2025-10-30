import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeeService {
  private employees: any[] = [];

  create(dados: CreateEmployeeDto) {
    const funcionario = {
      id: this.employees.length + 1,
      ...dados,
    };
    this.employees.push(funcionario);
    return funcionario;
  }

  findAll() {
    return this.employees;
  }

  findOne(id: number) {
    const func = this.employees.find(f => f.id === id);
    if (!func) {
      throw new NotFoundException('Funcionário não encontrado');
    }
    return func;
  }

  update(id: number, dados: UpdateEmployeeDto) {
    const index = this.employees.findIndex(f => f.id === id);
    if (index === -1) {
      throw new NotFoundException('Funcionário não encontrado');
    }
    this.employees[index] = { ...this.employees[index], ...dados };
    return this.employees[index];
  }

  remove(id: number) {
    const index = this.employees.findIndex(f => f.id === id);
    if (index === -1) {
      throw new NotFoundException('Funcionário não encontrado');
    }
    const removed = this.employees.splice(index, 1);
    return removed[0];
  }
}
