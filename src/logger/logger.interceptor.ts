import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { CustomLogger } from './logger.service';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggerInterceptor implements NestInterceptor {
  constructor(private readonly logger: CustomLogger) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const { method, url, query, body } = req;
    const startedAt = Date.now();
    const dateEvent = new Date().toISOString();
    const controller = context.getClass().name;

    return next.handle().pipe(
      tap(() => {
        const res = context.switchToHttp().getResponse();
        const statusCode = res.statusCode;

        this.logger.log(
          `${dateEvent} ${controller} ` +
            `${method} ${url} ` +
            `query=${JSON.stringify(query)} ` +
            `body=${JSON.stringify(body)} ` +
            `status=${statusCode} ` +
            `+${Date.now() - startedAt}ms`,
        );
      }),
    );
  }
}
