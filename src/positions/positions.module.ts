import { Module } from '@nestjs/common';
import { PositionsService } from './positions.service';
import { PositionsController } from './positions.controller';
<<<<<<< HEAD
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [PositionsController],
  providers: [PositionsService],
})
export class PositionsModule {}
=======
import { DatabaseModule } from '../database/database.module'; // ✅ Correct Import

@Module({
  imports: [DatabaseModule], 
  controllers: [PositionsController],
  providers: [PositionsService],
})
export class PositionsModule {}
>>>>>>> 5d7923ab (Fix build script to use tsc)
