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

bootstrap();
