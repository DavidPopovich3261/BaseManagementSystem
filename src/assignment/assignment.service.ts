import { Injectable } from '@nestjs/common';
import { Assignment } from './Assignment.entity';
import { InjectModel } from '@nestjs/sequelize';

@Injectable()
export class AssignmentService {
     constructor(
            @InjectModel(Assignment)
            private readonly injectshift: typeof Assignment,) {
        }
}
