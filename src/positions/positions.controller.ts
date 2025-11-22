import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common'; // 👈 Import Request & Post
import { Request as ExpressRequest } from 'express';
import { PositionsService } from './positions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('positions')
export class PositionsController {
  constructor(private readonly positionsService: PositionsService) {}

  @UseGuards(JwtAuthGuard)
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