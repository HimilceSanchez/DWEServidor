import { IsEmail, IsInt, IsNumber, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength, ValidateNested } from 'class-validator';
import { AdressDto } from '../../../common/dto/adress.dto';
import { Type } from 'class-transformer';

export class CreateClienteDto {
// @IsNumber() /* funcion externa que valida que es un número */
   @IsOptional()
    @IsString()
    @Matches(/^\d{8}[A-Z]$/, {message: 'El nif no es correcto, 8 números y una letra mayúscula'})
    nif: string;
   
    //Edad esta comprendidad entre 18 y 58
    @IsInt({message: 'La edad es un entero'}) /* funcion externa que valida que es un número */
    @IsOptional()
    edad: number;

    @IsOptional()
    @IsString() /* funcion externa que valida que es un string */
    nombre: string;

    @IsOptional()
    @IsString() /* funcion externa que valida que es un string */
    apellido: string;

    @IsOptional()
    @IsNumber()
   comision: number;


    // @IsOptional()
    // @IsArray() /* funcion externa que valida que es un array */
    // @ArrayMinSize(2, {message: 'Debe tener al menos 2 teléfonos'})
    // @ArrayMaxSize(3, {message: 'Debe tener  3 teléfonos'})    
    // telefonos: string[];
    
    // @IsOptional()
    // @IsArray()
    // @ArrayMinSize(3, {message: 'Debe tener al menos 3 direcciones'})
    // @ValidateNested({each: true}) //valida cada uno de los elementos del array
    // @Type(() => AdressDto) //indica el tipo de los elementos del array
    // direcciones: AdressDto[]; //array de direcciones

    @ValidateNested({each: true}) //valida cada uno de los elementos del array
    @Type(() => AdressDto)
    direccion: AdressDto; //objeto de tipo direccion
}