import { IsNumber, IsString } from "class-validator";

export class AddressDto {
    @IsString()
    calle: string;

    @IsString()
    pais: string;

    @IsString()
    ciudad: string;

    @IsNumber()
    numero: number;
}