import { Injectable } from '@nestjs/common';
const seedClientes = require('./data/clientes.json');
import { Cliente } from '../clientes/entities/cliente.entity';
import { ClientesService } from '../clientes/clientes.service';

@Injectable()
export class SeedService {

  constructor(
    private readonly clientesService:  ClientesService,
  ) {}
  loadData() {
    console.log('Cargando datos de clientes desde JSON...');
    this.insertnewClientes();
    return {
      data: seedClientes
    };
  }

  private insertnewClientes() {
    console.log('seedClientes type:', typeof seedClientes, 'isArray:', Array.isArray(seedClientes));
    console.log('seedClientes content:', seedClientes);
    
    if (!Array.isArray(seedClientes)) {
      console.error('seedClientes is not an array');
      return;
    }
    
    const insertPromisesClientes: any[] = [];
    seedClientes.forEach((cliente: any) => {
      insertPromisesClientes.push(this.clientesService.new(cliente));
      console.log(cliente.name);
    })
  }


}
