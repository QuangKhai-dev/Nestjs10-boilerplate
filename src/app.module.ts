import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { LoggerModule } from 'nestjs-pino';
import { TerminusModule } from '@nestjs/terminus';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { RedisModule } from './redis/redis.module';
import { HealthController } from './health/health.controller';
import { THROTTLE_LIMITS } from './common/constants/throttle.constants';
import { Request, Response } from 'express';

interface RequestWithId extends Request {
  id: string;
}

@Module({
  imports: [
    // Load environment variables and configuration.
    // isGlobal: true makes ConfigModule available in all modules without re-import.
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // Configure Pino logger for structured logging.
    // JSON logs in production, pretty logs in development.
    // Automatically logs all HTTP requests and responses.
    LoggerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        pinoHttp: {
          level:
            configService.get<string>('NODE_ENV') === 'production'
              ? 'info'
              : 'debug',
          transport:
            configService.get<string>('NODE_ENV') !== 'production'
              ? {
                  target: 'pino-pretty',
                  options: {
                    colorize: true,
                    singleLine: false,
                    translateTime: 'SYS:standard',
                  },
                }
              : undefined,
          serializers: {
            req: (req: RequestWithId) => ({
              id: req.id, // Bây giờ đã an toàn
              method: req.method,
              url: req.url,
            }),
            res: (res: Response) => ({
              statusCode: res.statusCode,
            }),
          },
        },
      }),
      inject: [ConfigService],
    }),
    // Health check module for monitoring application and dependencies status.
    // Provides endpoints to check database, Redis, and overall health.
    TerminusModule,
    // Configure Throttler for rate limiting and brute force protection.
    // Default limit: 100 requests per minute (can be overridden per endpoint).
    // Note: Currently using in-memory storage. Can be upgraded to Redis storage later if needed.
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: () => ({
        throttlers: [
          {
            name: 'default',
            ttl: THROTTLE_LIMITS.DEFAULT[1] * 1000, // Convert seconds to milliseconds
            limit: THROTTLE_LIMITS.DEFAULT[0],
          },
        ],
        // Using in-memory storage by default.
        // To use Redis storage, import ThrottlerStorageRedisService and inject it here.
      }),
      inject: [],
    }),
    // Import database module separately for better code organization.
    // See database.module.ts for TypeORM configuration.
    DatabaseModule,
    // Import Redis module for caching, session storage, and real-time features.
    // Uses ioredis directly. See redis.module.ts for configuration.
    RedisModule,
  ],
  controllers: [AppController, HealthController],
  providers: [
    AppService,
    // Enable ThrottlerGuard globally to protect all endpoints.
    // Individual endpoints can override limits using @Throttle() decorator.
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
