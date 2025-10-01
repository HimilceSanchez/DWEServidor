import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';  

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // habilitar el mecanismo de validacion global
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // eliminar propiedades no definidas en el DTO
    forbidNonWhitelisted: true, // lanzar error si hay propiedades no definidas
    transform: true, // transformar los datos al tipo definido en el DTO
  }));
  await app.listen(3000);
}
bootstrap();
