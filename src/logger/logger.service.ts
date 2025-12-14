import { Injectable, LoggerService, Scope } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  existsSync,
  mkdirSync,
  statSync,
  renameSync,
  appendFileSync,
} from 'node:fs';
import { dirname, extname } from 'node:path';

type Level = 'verbose' | 'debug' | 'log' | 'warn' | 'error';
@Injectable({ scope: Scope.TRANSIENT })
export class CustomLogger implements LoggerService {
  private readonly target: 'console' | 'file';
  private readonly filePath?: string;
  private readonly maxSizeBytes: number;
  private readonly levelLog: number;

  constructor(private readonly config: ConfigService) {
    const rawTarget = this.config.get<string>('LOG_TYPE_OUTPUT') ?? 'console';
    this.target = rawTarget === 'file' ? 'file' : 'console';

    if (this.target === 'file') {
      this.filePath = 'logs/app.log';
      const dir = dirname(this.filePath);
      if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
      }
    }

    this.maxSizeBytes = parseInt(
      this.config.get<string>('LOG_SIZE_BYTE') ?? '1000',
    );

    this.levelLog = parseInt(this.config.get<string>('LOG_LEVEL') ?? '2');
  }

  private mapToNumericLevel(level: Level): number {
    const map: Record<Level, number> = {
      verbose: 0,
      debug: 1,
      log: 2,
      warn: 3,
      error: 4,
    };
    return map[level];
  }

  private isAllowed(level: Level): boolean {
    const n = this.mapToNumericLevel(level);
    switch (this.levelLog) {
      case 0:
        return n >= 4;
      case 1:
        return n >= 3;
      case 2:
      default:
        return true;
    }
  }

  private rotateIfNeeded() {
    if (!this.filePath || existsSync(this.filePath)) return;

    const stats = statSync(this.filePath);
    if (stats.size < this.maxSizeBytes) return;

    const ext = extname(this.filePath);
    const base = ext ? this.filePath.slice(0, -ext.length) : this.filePath;
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const rotatedName = `${base}.${timestamp}${ext}`;

    renameSync(this.filePath, rotatedName);
  }

  private write(level: Level, message: string) {
    if (!this.isAllowed(level)) return;

    if (this.target === 'console') {
      switch (level) {
        case 'log':
          console.log(message);
          break;
        case 'error':
          console.error(message);
          break;
        case 'warn':
          console.warn(message);
          break;
        case 'debug':
        case 'verbose':
          (console.debug ?? console.log)(message);
          break;
      }
    } else if (this.filePath) {
      this.rotateIfNeeded();
      appendFileSync(this.filePath, message + '\n');
    }
  }

  log(message: any, context?: string) {
    this.write('log', `[LOG] ${context ?? ''} ${message}`);
  }

  error(message: any, trace?: string, context?: string) {
    this.write('error', `[ERROR] ${context ?? ''} ${message} ${trace ?? ''}`);
  }

  warn(message: any, context?: string) {
    this.write('warn', `[WARN] ${context ?? ''} ${message}`);
  }

  debug(message: any, context?: string) {
    this.write('debug', `[DEBUG] ${context ?? ''} ${message}`);
  }

  verbose(message: any, context?: string) {
    this.write('verbose', `[VERBOSE] ${context ?? ''} ${message}`);
  }
}
