import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Shifts } from './shift.entity';
import { ShiftService } from './shift.service';
import { ShiftController } from './shift.controller';
import { UsersModule } from 'src/users/users.module';


@Module({
  imports: [SequelizeModule.forFeature([Shifts]),UsersModule],
  providers: [ShiftService],
  controllers: [ShiftController]
})
export class ShiftModule {}
