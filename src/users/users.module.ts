import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './users.entity';
import { UserModel } from 'src/auth/auth.service';



@Module({
  imports: [SequelizeModule.forFeature([User])],
  providers: [UsersService, UserModel],
  exports: [UsersService, UserModel],
})
export class UsersModule { }

