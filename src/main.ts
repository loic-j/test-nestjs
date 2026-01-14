import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  console.log('Starting application initialization...');

  // Simulate 10 second startup delay
  await new Promise((resolve) => setTimeout(resolve, 20000));

  console.log('Initialization complete, starting server...');
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
