import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { PositionsModule } from './positions/positions.module'; // 👈 MAKE SURE THIS IS HERE

@Module({
  imports: [
    DatabaseModule,
    UsersModule,
    AuthModule,
    PositionsModule, // 👈 AND THIS IS HERE
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}