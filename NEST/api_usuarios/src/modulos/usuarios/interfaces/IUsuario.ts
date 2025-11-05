//definir la estructura de datos de un objeeto usuario
//Interfaces --> a las estructuras de datos que se transmiten por la red
//types -->. para definir estructuras de datos internas o esquemas de datos
//dtos --> para validar estructuraas de datos que se reciben desde la red

export interface IAdress {
    calle: string;
    provincia: string;
    numero: string;
    ciudad: string;
    pais: string;
    codigo_postal: number;

}
export interface IUser {
    
    username: string;
    password: string;
    email: string;
    // edad: number;
    rol: string;
    // telefonos?: string[];
    id?: string;
    foto?: string;
    redes?: string;

    // esdelMadrid?: boolean;
    // direcciones?: IAdress[];
} 

export interface IRespUser {
    status: boolean;
    code: number;
    msg: string;
    data: IUser;
}


type TUsers = {
    id: number;
    name: string;
    email: string;
}