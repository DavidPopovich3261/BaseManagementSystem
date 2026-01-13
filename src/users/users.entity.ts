import { Table, Column, Model ,BelongsToMany} from 'sequelize-typescript';
import { Assignment } from 'src/assignment/Assignment.entity';
import { Shifts } from 'src/shift/shift.entity';

@Table
export class User extends Model {
    @Column
    declare name: string

    @Column
    declare password: string

    @Column
    declare email: string

    @Column
    declare roles: string

    @BelongsToMany(() => Shifts, () => Assignment)
    shifts: Shifts[]
}

