import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { config } from 'process';


  async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  const config = new DocumentBuilder()
  .setTitle('API Usuários')
  .setDescription('Exemplo de CRUD com validação e Swagger')
  .setVersion('1.0')
  .build();
  await app.listen(process.env.PORT ?? 3000);
const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api', app, document);
}

bootstrap(); 





