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
import { Shift } from './shift.DTO';

@Controller('shift')
export class ShiftController {
    constructor(
        private shiftService: ShiftService
    ) { }

    @UseGuards(AuthGuard)
    @Get('findmyshift')
    async findmyshift(@Request() req) {
        return await this.shiftService.findjoin(req.user.username)
    }

    @UseGuards(Commander)
    @Get('getalljoins')
    async getalljoins() {
        return await this.shiftService.findalljoin()
    }
    @UseGuards(Commander)
    @Post('getjoinbyname')
    async getjoinbyname(@Body() body) {
        return await this.shiftService.findjoin(body.findjoinbyname)
    }

    @UseGuards(Commander)
    @Post('createshift')
    async createshift(@Body(ValidationPipe) shift: Shift) {
        return await this.shiftService.createshift(shift)
    }
    @UseGuards(Commander)
    @Post('createjoin')
    async createjoin(@Body()body){
        return await this.shiftService.createjoin(body.shiftid,body.soldiername)
    }


}
