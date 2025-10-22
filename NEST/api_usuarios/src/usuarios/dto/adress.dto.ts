import { IsNumber, IsString } from "class-validator";

export class AdressDto {
    @IsString()
    calle: string;

    @IsString()
    pais: string;

    @IsString()
    ciudad: string;

    @IsString()
    numero: string;
}