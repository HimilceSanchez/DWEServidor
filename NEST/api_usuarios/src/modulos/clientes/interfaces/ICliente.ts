import { IAdress } from "src/modulos/usuarios/interfaces/IUsuario";

export interface ICliente {
    nif: string;
    edad: number;
    name: string;
    // email: string;
    comision: number;
    direccion: IAdress;
}
