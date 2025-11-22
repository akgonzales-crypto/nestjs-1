import { Module } from '@nestjs/common';
import { PositionsService } from './positions.service';
import { PositionsController } from './positions.controller';
import { DatabaseModule } from '../database/database.module'; // ✅ Correct Import

@Module({
  imports: [DatabaseModule], 
  controllers: [PositionsController],
  providers: [PositionsService],
})
export class PositionsModule {}