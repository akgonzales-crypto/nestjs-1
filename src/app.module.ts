import { Module } from '@nestjs/common';
<<<<<<< HEAD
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
=======
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
>>>>>>> ba569f9554608f07ac5196036afd5b946e52a432
