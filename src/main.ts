import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, OpenAPIObject } from '@nestjs/swagger';
import { load as loadYaml } from 'js-yaml';
import { readFile } from 'node:fs/promises';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const raw = await readFile('doc/api.yaml', 'utf-8');
  const doc = loadYaml(raw) as OpenAPIObject;
  SwaggerModule.setup('doc', app, doc);
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(4000);
}
bootstrap();
