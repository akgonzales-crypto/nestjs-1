import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; // <--- 1. NEW IMPORT
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PositionsModule } from './positions/positions.module'; 

@Module({
  imports: [
    // 2. This line loads your .env file into the app
    ConfigModule.forRoot({
      isGlobal: true, // This makes the variables available everywhere
    }),

    UsersModule, 
    AuthModule,
    PositionsModule 
  ],
})
export class AppModule {}