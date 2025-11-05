//**** ORM --> Mapeo Objeto - Relacional ***** */

import { Adress } from "src/common/entities/adress";
import { BeforeInsert, Column, CreateDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity('cliente')
export class Cliente {
    
    @PrimaryColumn()
    nif: string

    @Column({ nullable:true,  length: 30})
    nombre: string;
    
    @Column({ nullable:true,  length: 30})
    apellidos: string;

    @Column('int', {default: 18})
    edad: number;
    
    // @Column({nullable: false, unique: true})
    // email: string;
    
    @Column('float', {default: 0.3})
    comision: number;

    @Column(() => Adress, { prefix: '' }) adress: Adress;
    
  
    //**** MECENISMOS DE SEGURIDAD  *****/
    //monitorizar y auditarlos registros de usuarios y 
    //tabla de accesos --> login/logout/change Profile ...  
   

    @BeforeInsert() //evento disparador
    CheckNif(){ // método manejador del evento
        console.log('Antes nif de insertar el usuario en la BD');
        if (!this.nif.includes('-')){
            const letra = this.nif.slice(-1).toUpperCase();
            const numeros = this.nif.slice(0, -1);
            this.nif = `${numeros}-${letra}`;   
        }

    }
//     @BeforeInsert()
//     checkApellidos() {
//         console.log('Antes de insertar el usuario en la BD');
//         if (!this.apellidos){
//             this.apellidos = 'invitado';
//         }

//         this.apellidos = this.apellidos
//                     .replaceAll(' ', '_')
//                     .toUpperCase();  
//     }
}