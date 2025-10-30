import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { EmployeeModule } from './employee/employee.module';

@Module({
  imports: [ProductsModule, EmployeeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}