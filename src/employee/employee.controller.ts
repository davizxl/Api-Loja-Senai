  import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
  import { EmployeeService } from './employee.service';
  import { CreateEmployeeDto } from './dto/create-employee.dto';
  import { UpdateEmployeeDto } from './dto/update-employee.dto';

  @Controller('employee')
  export class EmployeeController {
    constructor(private readonly employeeService: EmployeeService) {}

    @Post()
    create(@Body() dados: CreateEmployeeDto) {
      return this.employeeService.create(dados);
    }

    @Get()
    findAll() {
      return this.employeeService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
      return this.employeeService.findOne(Number(id));
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dados: UpdateEmployeeDto) {
      return this.employeeService.update(Number(id), dados);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
      return this.employeeService.remove(Number(id));
    }
  }


