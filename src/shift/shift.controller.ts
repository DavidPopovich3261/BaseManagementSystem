import {
    Body,
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Post,
    Request,
    UseGuards,
    ValidationPipe
} from '@nestjs/common';
import { ShiftService } from './shift.service';
import { AuthGuard, Commander } from 'src/auth/auth.guard';

@Controller('shift')
export class ShiftController {
    constructor(
        private shiftService: ShiftService
    ) { }

    @UseGuards(AuthGuard)
    @Get('findmyshift')
    findmyshift(@Request()req){
        return this.shiftService.findjoin(req.user.username)
    }

    @UseGuards(Commander)
    @Get('getalljoins')
    getalljoins(){
        return this.shiftService.findalljoin()
    }
    @UseGuards(Commander)
    @Post('getjoinbyname')
    getjoinbyname(@Body() body) {
        return this.shiftService.findjoin(body.findjoinbyname)
    }

    @UseGuards(Commander)
    @Post('createshift')
    createshift(@Body() body) {
        return this.shiftService.createshift(body.shift, body.soldier)
    }

}
