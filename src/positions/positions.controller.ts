import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  UseGuards, 
  Req, 
  HttpCode,      // <--- Imported
  HttpStatus     // <--- Imported
} from '@nestjs/common';
import { PositionsService } from './positions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Request } from 'express';

// OPTIMIZATION: Applying the Guard here protects ALL routes in this controller
@UseGuards(JwtAuthGuard) 
@Controller('positions')
export class PositionsController {
  constructor(private readonly positionsService: PositionsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED) // <--- THE FIX: Forces 201 Created
  async create(
    @Req() req: Request,
    @Body() body: { position_code: string; position_name: string },
  ) {
    const user = req.user as any; 
    
    // Note: Standard JWTs usually use 'sub' for the ID, but check your AuthStrategy
    // if your token payload uses 'id' or 'userId' instead.
    const userId = user?.sub || user?.userId || user?.id; 

    if (!userId) throw new Error('User ID not found in token');

    return this.positionsService.create(body.position_code, body.position_name, userId);
  }

  @Get()
  async getAll() {
    return this.positionsService.getAll();
  }

  @Get(':id')
  async getOne(@Param('id') id: number) {
    return this.positionsService.getOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() body: any) {
    return this.positionsService.update(id, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: number) {
    return this.positionsService.delete(id);
  }
}