import { Transform } from "class-transformer";
import { IsString, IsDate } from "class-validator";

export class Shift {
    @IsDate()
    @Transform(({ value }) => new Date(value))
    startTime: Date

    @IsDate()
    @Transform(({ value }) => new Date(value))
    endTime: Date

    @IsString()
    location: string

}