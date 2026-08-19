import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Permitir CORS para qualquer origem
  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
