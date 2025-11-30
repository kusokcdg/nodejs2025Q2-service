import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, OpenAPIObject } from '@nestjs/swagger';
import { load as loadYaml } from 'js-yaml';
import { readFile } from 'node:fs/promises';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const port = config.get<number>('PORT') ?? 4000;

  const raw = await readFile('doc/api.yaml', 'utf-8');
  const doc = loadYaml(raw) as OpenAPIObject;
  doc.servers = [{ url: `http://localhost:${port}/` }];
  SwaggerModule.setup('doc', app, doc);

  app.useGlobalPipes(new ValidationPipe());
  await app.listen(port);
}
bootstrap();
