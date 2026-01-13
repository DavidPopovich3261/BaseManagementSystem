import { Module } from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Assignment } from './Assignment.entity';

@Module({
  imports: [SequelizeModule.forFeature([Assignment])],

  providers: [AssignmentService]
})
export class AssignmentModule { }
