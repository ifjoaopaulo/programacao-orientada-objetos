import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { criarBanco } from './criar-banco';

async function bootstrap() {
  await criarBanco();

  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
