<<<<<<< HEAD
import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { PositionsService } from './positions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Request } from 'express';
=======
import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common'; // 👈 Import Request & Post
import { Request as ExpressRequest } from 'express';
import { PositionsService } from './positions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
>>>>>>> 5d7923ab (Fix build script to use tsc)

@Controller('positions')
export class PositionsController {
  constructor(private readonly positionsService: PositionsService) {}

  @UseGuards(JwtAuthGuard)
<<<<<<< HEAD
  @Post()
  async create(
    @Req() req: Request,
    @Body() body: { position_code: string; position_name: string },
  ) {
    const user = req.user as any; 
    console.log('Decoded JWT user:', user);

    const userId = user?.sub;
    if (!userId) throw new Error('User ID not found in token');

    return this.positionsService.create(body.position_code, body.position_name, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.positionsService.getAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOne(@Param('id') id: number) {
    return this.positionsService.getOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: number, @Body() body: any) {
    return this.positionsService.update(id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: number) {
    return this.positionsService.delete(id);
  }
}
=======
  @Get()
  findAll() {
    return this.positionsService.findAll();
  }

  // 👇 NEW CREATE ENDPOINT
  @Post()
  create(@Request() req: ExpressRequest, @Body() body: { position_code: string; position_name: string }) {
    // req.user.id comes from the JWT Token automatically
    // req.user.id comes from the JWT Token automatically
    const user = req.user as any;
    return this.positionsService.create(
      user.id, 
      body.position_code, 
      body.position_name
    );
  }
}
>>>>>>> 5d7923ab (Fix build script to use tsc)
