import {
  ArrayMaxSize, ArrayMinSize, IsArray, IsInt, IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
    Min,
    MinLength,
    IsIn,
    IsBoolean,
    IsUUID,
    ValidateNested
} from "class-validator";

import { AddressDto } from "./adress.dto";
import { Type } from "class-transformer";
import { Optional } from "@nestjs/common";
//peticion a los roles que hay en la tabla roles de la api
const roles: string[] = ['administrador', 'usuario', 'invitado'];

export class CreateUserDto {
    @IsUUID() // Decorador para validar que es un UUID (identificador único universal 32 o 36 caracteres(-))
    //@IsNumber() // Decorador para validar que es un número
    id: number;

    @IsString()
    @IsOptional() // Decorador para validar que es un string y opcional
    @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
    @MaxLength(50, { message: 'El nombre no puede tener más de 50 caracteres' })
    name: string;

    @IsString() // Decorador para validar que es un string

    email: string;


    @IsInt({ message: 'La edad debe ser un número entero' })
    @Max(100, { message: 'La edad no puede ser mayor a 100' })
    @Min(18, { message: 'La edad no puede ser menor a 18' })
    edad: number;

    @IsArray() // Decorador para validar que es un array
    @ArrayMinSize(1, { message: 'Debe tener al menos un teléfono' })
    @ArrayMaxSize(3, { message: 'No puede tener más de 3 teléfonos' })
    telefonos: string[];

    @IsString()
    @Matches(/^[0-9]{8}[A-Za-z]$/, { message: 'El NIF no es válido' }) // Decorador para validar que es un string y que cumple con el formato de NIF
    nif: string;

    @IsIn(roles, { message: `El rol debe ser uno de los siguientes: ${roles}` })
    rol: string;

    @IsOptional()
    @IsBoolean()
    esdelMadrid: boolean;

    @IsOptional()
    @IsArray() // Decorador para validar que es un array
    @ValidateNested({ each: true }) // Decorador para validar que es un array de objetos y que cada objeto cumple con las validaciones del AddressDto
    @Type(() => AddressDto) // Decorador para transformar el objeto a la clase AddressDto 
    direcciones: AddressDto[];//array de direcciones (AddressDto)
}

function IsMinLength(arg0: number, arg1: { message: string; }): (target: CreateUserDto, propertyKey: string) => void {
    throw new Error("Function not implemented.");
}