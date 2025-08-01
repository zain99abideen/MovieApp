import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
   const app = await NestFactory.create(AppModule);
  // Enable validation for all incoming requests
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // removes extra properties not defined in DTO
      forbidNonWhitelisted: true, // throws error if extra props sent
      transform: true, // transforms payloads to DTO classes
    }),
  );
 
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
