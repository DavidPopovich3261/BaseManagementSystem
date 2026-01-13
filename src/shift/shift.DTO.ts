import { IsString, IsDate } from "class-validator";

export class Shift {
    @IsDate()
    startTime:Date

    @IsDate()
    endTime:Date

    @IsString()
    location:string

}