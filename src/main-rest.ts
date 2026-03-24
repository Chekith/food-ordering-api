import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app-rest.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS
  app.enableCors({
    origin: true,
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  await app.listen(3000);
  console.log('🚀 Application is running on: http://localhost:3000');
  console.log('📚 Available endpoints:');
  console.log('   POST /auth/register - Register new user');
  console.log('   POST /auth/login - Login user');
  console.log('   GET  /restaurants - View restaurants');
  console.log('   POST /orders - Create order');
  console.log('   GET  /orders - View orders');
  console.log('   POST /payment-methods - Add payment method');
}
bootstrap();
