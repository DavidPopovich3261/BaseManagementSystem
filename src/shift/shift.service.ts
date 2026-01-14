import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Shifts } from './shift.entity';
import { Shift } from './shift.DTO';
import { User } from 'src/users/users.entity';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class ShiftService {
    constructor(
        @InjectModel(Shifts)
        private readonly injectshift: typeof Shifts,
        private usersService: UsersService,
    ) {
    }

    async findjoin(username: string) {
        const Soldier = await this.usersService.findOne(username)
        if (!(Soldier instanceof User)) {
            return undefined
        }
        else {
            return await Soldier.$get('shifts')
        }

    }

    async findalljoin() {
        return await this.injectshift.findAll({ include: ['Users'], });
    }

    async createshift(shift: Shift) {
        return await this.injectshift.create<Shifts>({ startTime: shift.startTime, endTime: shift.endTime, location: shift.location })
    }

    async findall() {
        return await this.injectshift.findAll()
    }

    async createjoin(shiftid:string,soldiername:string){
        const soldier = await this.usersService.findOne(soldiername)
        if(soldier instanceof User){
            return await soldier.$add('shifts',shiftid)
        }
    }

}
