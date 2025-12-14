import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, OpenAPIObject } from '@nestjs/swagger';
import { load as loadYaml } from 'js-yaml';
import { readFile } from 'node:fs/promises';
import { ConfigService } from '@nestjs/config';
import { CustomLogger } from './logger/logger.service';

const globalLogger = new CustomLogger();
process.on('uncaughtException', (error: Error) => {
  globalLogger.error(
    `Uncaught exception: ${error.message}`,
    error.stack,
    'process',
  );
  process.exit(1);
});

process.on('unhandledRejection', (reason: any, promise: Promise<unknown>) => {
  let message = 'Unhandled Rejection';
  let stack: string | undefined;

  if (reason instanceof Error) {
    message = `${reason.name}: ${reason.message}`;
    stack = reason.stack;
  } else if (typeof reason === 'string') {
    message = reason;
  } else {
    try {
      message = JSON.stringify(reason);
    } catch {
      message = String(reason);
    }
    process.exit(1);
  }

  const meta = {
    event: 'unhandledRejection',
    pid: process.pid,
    nodeEnv: process.env.NODE_ENV,
    promise: promise?.toString?.() ?? String(promise),
    timestamp: new Date().toISOString(),
  };

  globalLogger.error(
    `${message} | meta=${JSON.stringify(meta)}`,
    stack,
    'process',
  );
});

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
