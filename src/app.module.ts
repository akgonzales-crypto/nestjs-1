import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
// 1. Import the missing module (adjust path if necessary)
import { PositionsModule } from './positions/positions.module'; 

@Module({
  imports: [
    UsersModule, 
    AuthModule,
    PositionsModule // 2. Add it here
  ],
})
export class AppModule {}