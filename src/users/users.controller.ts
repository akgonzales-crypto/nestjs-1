<<<<<<< HEAD
import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
=======
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
>>>>>>> 5d7923ab (Fix build script to use tsc)
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
<<<<<<< HEAD
    constructor(private usersService: UsersService) {}

    @UseGuards(JwtAuthGuard)
    @Get()
    async getAll() {
        return this.usersService.getAll();
    }

    @UseGuards(JwtAuthGuard)
    @Get(':id')
    async getOne(@Param('id') id: string) {
        return this.usersService.findById(+id);
    }
    
    @Post()
    async create(@Body() body: { username: string; password: string, email:string }) {
        return this.usersService.createUser(body.username, body.password, body.email);
    }

    @UseGuards(JwtAuthGuard)
    @Put(':id')
    async update(@Param('id') id: string, @Body() body: any) {
        return this.usersService.updateUser(+id, body);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    async remove(@Param('id') id: string) {
        return this.usersService.deleteUser(+id);
    }
=======
  constructor(private usersService: UsersService) {}

  // 🔒 PROTECTED: Requires 'Bearer Token' in Postman
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.usersService.getAll();
  }

  // 🔒 PROTECTED: Requires 'Bearer Token' in Postman
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.usersService.findById(+id);
  }

  // 🔓 PUBLIC: No token needed (Use this to create users via Postman)
  @Post()
  async create(
    @Body()
    body: {
      username: string;
      password: string;
      phone_number: string; // Expects snake_case in JSON
      full_name: string;    // Expects snake_case in JSON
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

  // 🔒 PROTECTED: Requires 'Bearer Token'
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body()
    body: {
      username?: string;
      password?: string;
      phone_number?: string;
      full_name?: string;
      email?: string;
      role?: string;
    }
  ) {
    return this.usersService.updateUser(+id, body);
  }

  // 🔒 PROTECTED: Requires 'Bearer Token'
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.usersService.deleteUser(+id);
  }
>>>>>>> 5d7923ab (Fix build script to use tsc)
}