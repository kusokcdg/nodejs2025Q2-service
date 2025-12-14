import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { CustomLogger } from './logger.service';

@Catch()
export class CustomExceptionFilter implements ExceptionFilter {
  constructor(private readonly logger: CustomLogger) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse();

    const isHttp = exception instanceof HttpException;
    const status = isHttp
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const message = isHttp
      ? exception.message
      : ((exception as any)?.message ?? 'Internal server error');

    const stack = exception instanceof Error ? exception.stack : undefined;

    this.logger.error(
      `Exception: ${message} | status=${status} | url=${(req as any)?.url}`,
      stack,
      'ExceptionFilter',
    );

    res.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: (req as any)?.url,
    });
  }
}
