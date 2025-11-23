<<<<<<< HEAD
import { Controller, Post, Body, UseGuards, Request, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService} from '../users/users.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService, private usersService: UsersService) {}

    @Post('register')
    async register(@Body() body: { username: string; password: string; email: string }) {
        return this.usersService.createUser(body.username, body.password, body.email);
    }

    @Post('login')
    async login(@Body() body: { username: string; password: string }) {
        const user = await this.authService.validateUser(body.username, body.password);
        if (!user) return { error: 'Invalid credentials' };
        return this.authService.login(user);
    }

    @Post('logout')
    async logout(@Body() body: { userId: number}) {
        return this.authService.logout(body.userId);
    }

    @Post('refresh')
    async refresh(@Body() body: { refreshToken: string }) {
        return this.authService.refreshTokens(body.refreshToken);
    }
=======
// i added phone number, full name and email

import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService
  ) {}

  @Post('register')
  async register(
    @Body() body: {
      username: string;
      password: string;
      phone_number: string;
      full_name: string;
      email: string;
    }
  ) {
    return this.usersService.createUser(
      body.username,
      body.password,
      body.phone_number,
      body.full_name,
      body.email
    );
  }

  @Post('login')
  async login(
    @Body() body: { username: string; password: string }
  ) {
    const user = await this.authService.validateUser(
      body.username,
      body.password
    );
    if (!user) return { error: 'Invalid credentials' };
    return this.authService.login(user);
  }

  @Post('logout')
  async logout(@Body() body: { userId: number }) {
    return this.authService.logout(body.userId);
  }

  @Post('refresh')
  async refresh(@Body() body: { refreshToken: string }) {
    return this.authService.refreshTokens(body.refreshToken);
  }
>>>>>>> 5d7923ab (Fix build script to use tsc)
}
