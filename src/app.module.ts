import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ShiftModule } from './shift/shift.module';
import { AssignmentModule } from './assignment/assignment.module';

@Module({
  imports: [AuthModule, UsersModule, ShiftModule, AssignmentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
