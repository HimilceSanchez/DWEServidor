import { Injectable } from '@nestjs/common';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node'; // for Node.js
import { CreateUserDto } from './dto/create-user.dto';
import {IRespUser, IUser} from './interfaces/IUsuario';

type Data = {
  users: IUser[]
}
@Injectable()
export class UsuariosService {
  private db: Low<IUser>;
  constructor(){
    const adaptador = new JSONFile('common/db/db.json');
    this.db = new Low(adaptador, { users: [] } );
  }

  async findOne(id: string){
    const data = await this.db.read();
    const usuario = this.db.data.users.find(usuarios => usuarios.id === +id);
    return usuario;
  }

  async findAll:Promise<IUser[]>{
    await this.db.read();//se bloquea
    return this.db.data?.users || [];
  }


  async new(usuarios: IUser){
    await this.db.read();// cargo la base de datos
  //  const usuario = { id: 3, name: "Claudia", email: "claudia@gmail.com"  };
    this.db.data.users.push(usuario); //inserta en el array users
    this.db.write(); //escribe en el fichero
    console.log(this.db.data.users);
    return {
      msg: 'Usuario creado',
      data: this.db.data.users
    }
  }
}