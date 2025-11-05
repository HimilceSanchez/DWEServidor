import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { Repository } from 'typeorm';
import { ICliente } from './interfaces/ICliente';

@Injectable()
export class ClientesService {
    //servicio --> Repositorio (inyectar repositorio)
    //repositorio --> SGBD (base de datos)
    constructor(
        @InjectRepository(Cliente)
        private readonly clientesRepository: Repository<Cliente>
    ) {

    }
    async new(cliente: ICliente) {
        const cliente_data = this.clientesRepository.create(cliente);
        await this.clientesRepository.save(cliente_data);
        return {
            status: true,
            code: 200,
            message: 'Cliente creado correctamente',
            data: cliente_data
        };
    }
}