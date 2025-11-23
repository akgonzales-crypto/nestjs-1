import { Module } from '@nestjs/common';
<<<<<<< HEAD
import { ConfigModule } from '@nestjs/config';

import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { PositionsModule } from './positions/positions.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // <-- REQUIRED
    DatabaseModule,
    UsersModule,
    AuthModule,
    PositionsModule,
  ],
})
export class AppModule {}
=======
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
>>>>>>> 5d7923ab (Fix build script to use tsc)
