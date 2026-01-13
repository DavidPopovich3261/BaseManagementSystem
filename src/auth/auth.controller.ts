

import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Request,
  UseGuards,
  ValidationPipe
} from '@nestjs/common';
import { AuthGuard,Commander } from './auth.guard';
import { Userdto } from './auth.DTO';
import { UserModel } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(
    private userModel:UserModel
  ) { }

  @Post('register')
  register(@Body(ValidationPipe)user:Userdto){
    return this.userModel.register(user)
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn(@Body() signInDto: Record<string, any>) {
    return this.userModel.signIn(signInDto.username, signInDto.password);
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }
}
