import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("/usuarios") /* endpoint /usuarios */
  getusuarios(): any{
    return [
      {id: 1, nombre: "Juan", apellido: "Perez"},
      {id: 2, nombre: "Ana", apellido: "Gomez"},
    ]
  }

  /* 1. nuevo usuario
  2. actualizar usuario
  3. eliminar usuario 
  */

  @Get("/newusuario") /* endpoint /usuarios/nuevo */
  getnuevo(): any{
    return [
      {},

    ]
  }

  @Get("/actualizar") /* endpoint /usuarios/actualizar */
  getactualizar(): any{
    return [
      {},
    ]
  }

  @Get("/eliminar") /* endpoint /usuarios/eliminar */
  geteliminar(): any{
    return [
      {},
    ]
  }
}
