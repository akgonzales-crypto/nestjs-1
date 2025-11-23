import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

async function bootstrap() {
  dotenv.config();
<<<<<<< HEAD
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  const port = process.env.PORT || 3000;
  await app.listen(process.env.PORT || 3000, '0.0.0.0');
  console.log(`✅ Server is running on http://0.0.0.0:${port}`);
}

bootstrap();
=======

  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT || 3001;

  app.enableCors(); // optional, but useful for frontend calls
  await app.listen(port);

  console.log(` Server running on http://localhost:3000${port}`);
}

bootstrap();
>>>>>>> 5d7923ab (Fix build script to use tsc)
