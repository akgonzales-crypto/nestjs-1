import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
<<<<<<< HEAD
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';

@Module({
    imports: [
        UsersModule, 
        PassportModule,
        JwtModule.register({
            secret: process.env.JWT_ACCESS_TOKEN_SECRET || 'access_secret',
            signOptions: { expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || '900s' },
        }),
    ],
    providers: [AuthService, JwtStrategy],
    controllers: [AuthController],
})
export class AuthModule {}
=======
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
>>>>>>> 5d7923ab (Fix build script to use tsc)
