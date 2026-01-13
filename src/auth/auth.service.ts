

import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Userdto } from './auth.DTO';
import { InjectModel } from '@nestjs/sequelize';
import { User } from 'src/users/users.entity';


@Injectable()
export class UserModel {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,
    private jwtService: JwtService,
    private usersService: UsersService,
  ) { }

  async register(user:Userdto) {
    const passwordhash = await bcrypt.hash(user.password, 10);
    return await this.userModel.create<User>({ name: user.username, password: passwordhash, email: user.email, roles: user.roles })
  }

  async signIn(username: string, pass: string,): Promise<{ access_token: string }> {
    const user = await this.usersService.findOne(username);    
    if (user == undefined) throw new UnauthorizedException();
    if (!(await bcrypt.compare(pass, user.password))) {
      throw new UnauthorizedException();
    }
    const payload = {username: user.name, roles: user.roles };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
