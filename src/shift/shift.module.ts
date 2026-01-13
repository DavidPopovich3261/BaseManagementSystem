import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Shifts } from './shift.entity';
import { ShiftService } from './shift.service';
import { ShiftController } from './shift.controller';
import { UsersService } from 'src/users/users.service';


@Module({
  imports: [SequelizeModule.forFeature([Shifts])],
  providers: [ShiftService,UsersService],
  controllers: [ShiftController,UsersService]
})
export class ShiftModule {}
