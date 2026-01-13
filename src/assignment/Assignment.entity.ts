import { Table, Column, Model,ForeignKey } from 'sequelize-typescript';
import { Shifts } from 'src/shift/shift.entity';
import { User } from 'src/users/users.entity';


@Table({
    timestamps: false,
})
export class Assignment extends Model{
    @ForeignKey(() => User)
    @Column
    declare userId: number;

    @ForeignKey(() => Shifts)
    @Column
    declare Shiftsid: number;
}


