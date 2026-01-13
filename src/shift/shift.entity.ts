import { Table, Column, Model ,BelongsToMany} from 'sequelize-typescript';
import { User } from 'src/users/users.entity';
import { Assignment } from 'src/assignment/Assignment.entity';

@Table
export class Shifts extends Model {
    @Column
    declare startTime: Date

    @Column
    declare endTime: Date

    @Column
    declare location: string

    @BelongsToMany(()=> User ,()=> Assignment)
    Users: User[]
}
