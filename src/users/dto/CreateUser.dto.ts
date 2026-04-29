
import {IsEmail, IsNotEmpty, IsOptional, IsString} from "class-validator"

export class CreatUserDto {



    
    @IsString()
    @IsNotEmpty()
     username :  string ;



     @IsEmail()
     @IsNotEmpty()
     
     email :  string;


     @IsString()
     @IsOptional()
     
     displayName? : string ;
}