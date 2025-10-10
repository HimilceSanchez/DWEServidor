import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ParseUUIDPipe } from '@nestjs/common';

@Controller('usuarios') /* tabla de mapeo ruta y controlador */
export class UsuariosController {
  //inyectar el servicio UsuariosService en UsuariosController
  //solo se inyectan clases con el decorador @Injectable
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get() /* endponit raiz -- home */ getHome() {
    return 'home del seccion usuarios'
  }

  //detalle de todos los productos
  @Get('all') /* endponit raiz */ getAll() {
    return this.usuariosService.findAll();
  }

  // detalle de un producto, se le pasa el $id por Get y devuelve el producto
  // --> select * from productos where $id=productos.id
  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe({ version: '4' })) id: string) {
    console.log(typeof id); //typeof id es string 
    return this.usuariosService.findOne(id);
  }
  //Métodos ENDPOINT --> DECORADOR get, post, put, delete...
  @Post('new') /* endponit raiz */ 
  add(@Body() usuarioDTO: CreateUserDto) {
   return this.usuariosService.new(usuarioDTO);

    // return this.usuariosService.new(usuario);
  }
  //metodo interno para borrar usuarios., NO ES ENDPOINT
  delete(){
    return 'borrado de usuarios'
  }


}