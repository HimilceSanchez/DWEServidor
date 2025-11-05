//**** ORM --> Mapeo Objeto - Relacional ***** */

import { Adress } from "src/common/entities/adress";
import { BeforeInsert, Column, CreateDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

//create table usuario (id ....)
//LOGICA DE NEGOCIO DE LA ENTIDAD USUARIO. Hola


@Entity('usuario')
export class Usuario {
    
    @PrimaryGeneratedColumn('uuid')
    id: string;
    

    @Column({ nullable:true,  length: 30})
    username: string;

    @Column()
    password: string;

    // @Column('int', {default: 18})
    // edad: number;
    
    @Column({nullable: false, unique: true})
    email: string;

    @Column()
    foto: string;
    
    @Column()
    rol: string;

    @Column({ nullable:true })
    redes: string;

    /* crear un objeto embebido con las redes sociales */

    // @Column(() => Adress, { prefix: 'direccion' }) direccion: Adress;
  
    //**** MECENISMOS DE SEGURIDAD  *****/
    //monitorizar y auditarlos registros de usuarios y 
    //tabla de accesos --> login/logout/change Profile ...  
    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
    
    //deletedAt: Date;
    //@Before/After-Insert/Update/Remove 


    // @BeforeInsert() //evento disparador
    // CheckNif(){ // método manejador del evento
    //     console.log('Antes nif de insertar el usuario en la BD');
    //     if (!this.nif.includes('-')){
    //         const letra = this.nif.slice(-1).toUpperCase();
    //         const numeros = this.nif.slice(0, -1);
    //         this.nif = `${numeros}-${letra}`;   // Añadir guion
    //     }

    // }
    @BeforeInsert()
    checkName() {
        console.log('Antes de insertar el usuario en la BD');
        if (!this.username){
            this.username = 'invitado';
        }

        this.username = this.username
                    .replaceAll(' ', '_')
                    .toUpperCase();  
    }
}