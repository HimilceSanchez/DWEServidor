import { IsNumber, IsString } from "class-validator";

export class AdressDto {
    @IsString()
    calle: string;

    @IsString()
    numero: string;
    
    @IsString()
    ciudad: string;

    @IsString()
    provincia: string;

    @IsString()
    pais: string;

    @IsNumber()
    codigo_postal: number;
}