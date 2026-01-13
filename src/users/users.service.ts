
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './users.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User)
        private readonly userModel: typeof User,
    ) {}

    async createuser(user) {
        return await this.userModel.create<User>({ name: user.username, password: user.password, email: user.email, roles: user.roles })
    }
    
    async findOne(username: string) {
        return await this.userModel.findOne({ where: { name: username } });
    }

    async findall(){
        return await this,this.userModel.findAll()
    }
}
