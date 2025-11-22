<<<<<<< HEAD
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

async function bootstrap() {
  dotenv.config();

  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT || 3001;

  app.enableCors(); // optional, but useful for frontend calls
  await app.listen(port);

  console.log(` Server running on http://localhost:3000${port}`);
}

=======
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
>>>>>>> ba569f9554608f07ac5196036afd5b946e52a432
bootstrap();
