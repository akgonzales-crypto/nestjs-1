import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy'; // 👈 1. IMPORT THIS

@Module({
  imports: [
    UsersModule,
    JwtModule.register({
      global: true,
      secret: 'mySuperSecretKey123', // Ensure this matches your Strategy!
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  // 👇 2. ADD IT HERE
  providers: [AuthService, JwtStrategy], 
  exports: [AuthService],
})
export class AuthModule {}