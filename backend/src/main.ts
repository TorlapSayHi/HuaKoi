import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  const port = Number(config.get<string>('BACKEND_PORT') ?? 3000);
  const frontendUrl =
    config.get<string>('FRONTEND_URL')?.trim() ?? 'http://localhost:4200';

  app.setGlobalPrefix('api');
  app.enableCors({
    origin: frontendUrl,
    credentials: true,
  });

  await app.listen(port);
}

await bootstrap();
