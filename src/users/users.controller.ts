import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Req,
  Param,
  UseGuards,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Request } from 'express';

// DTOs
interface RegisterUserDto {
  username: string;
  password: string;
  email: string;
}

interface UpdateUserDto {
  username?: string;
  password?: string;
  email?: string;
  role?: string;
}

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  // Public registration
  @Post('register')
  async register(@Body() body: RegisterUserDto) {
    const { username, password, email } = body;
    if (!username || !password || !email) {
      throw new BadRequestException('username, password, and email are required');
    }
    return this.usersService.createUser(username, password, email);
  }

  // Protected routes
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAllUsers() {
    return this.usersService.getAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Req() req: Request & { user: any }) {
    return req.user;
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getUserById(@Param('id') id: string) {
    const user = await this.usersService.findById(Number(id));
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async updateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
    return this.usersService.updateUser(Number(id), body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    await this.usersService.deleteUser(Number(id));
    return { message: `User ${id} deleted successfully` };
  }
}
