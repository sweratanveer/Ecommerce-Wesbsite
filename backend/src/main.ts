import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Allow requests from SCENT HEAVEN frontend
  app.enableCors({
    origin: process.env.CORS_ORIGINS
      ? process.env.CORS_ORIGINS.split(',').map((origin) => origin.trim())
      : ['http://localhost:3000', 'https://scenthaven.pk'],
    credentials: true,
  });

  // Validate and transform incoming request data
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // All backend routes will start with /api
  app.setGlobalPrefix('api');

  // Use the port provided by cPanel/hosting
  const port = process.env.PORT || 4000;

  await app.listen(port);

  console.log(`SCENT HAVEN backend is running on port ${port}`);
}

bootstrap();