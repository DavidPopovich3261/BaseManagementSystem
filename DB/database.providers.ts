
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersModule } from 'src/users/users.module';
import { ShiftModule } from 'src/shift/shift.module';
import { Assignment } from 'src/assignment/Assignment.entity';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: '127.0.0.1',
      port: 3306,
      username: 'root',
      password: 'rootpassword',
      database: 'mydb',
      autoLoadModels: true,
      synchronize: true, 
    }),
    UsersModule,
    ShiftModule,
    Assignment
  ],
})
export class DatabaseModule {}