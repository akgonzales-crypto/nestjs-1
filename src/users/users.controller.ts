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
  InternalServerErrorException, // Added this just in case you want to throw specific errors
  HttpException,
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
    try {
      const { username, password, email } = body;
      
      if (!username || !password || !email) {
        throw new BadRequestException('username, password, and email are required');
      }

      // ADDED: await is necessary here to catch the error locally
      return await this.usersService.createUser(username, password, email);
    } catch (error: unknown) {
      // --- DEBUGGING LOGS ---
      console.error("=====================================");
      console.error("ERROR IN REGISTER CONTROLLER:");
      console.error(error);
      console.error("=====================================");
      
      // If the error is already an HttpException (like BadRequest), rethrow it
      if (error instanceof HttpException) {
        throw error;
      }
      
      // Otherwise, safely extract a message and throw internal server error so NestJS knows something went wrong
      const message = error instanceof Error ? error.message : String(error);
      throw new InternalServerErrorException(message);
    }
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