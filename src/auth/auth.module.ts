
import { Module } from '@nestjs/common';
// import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { DatabaseModule } from 'DB/database.providers';

const SECRET = process.env.SECRET

@Module({
  imports: [
    UsersModule,
    DatabaseModule,
    JwtModule.register({
      global: true,
      secret: "$2b$10$cfTZZCgoovYnhI39VGgw3eXTOc1GJz7lMSAOiI1QL5OGSM8DNNurO",
      signOptions: { expiresIn: "1h" },
    }),
  ],
  providers: [UsersModule],
  controllers: [AuthController],
  exports: [UsersModule],
})
export class AuthModule {}
