import { IsString ,IsEnum , IsEmail} from "class-validator";

export class Userdto {

    @IsString()
    username:string
    password:string
    
    @IsEmail()
    email:string

    @IsEnum(["Soldier","Commander"])
    roles:"Soldier"|"Commander"

}