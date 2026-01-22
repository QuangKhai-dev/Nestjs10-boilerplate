import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

/**
 * Redis provider token for dependency injection.
 * Use this token to inject Redis client in your services.
 *
 * @example
 * constructor(@Inject('REDIS_CLIENT') private readonly redis: Redis) {}
 */
export const REDIS_CLIENT = 'REDIS_CLIENT';

/**
 * Redis provider factory.
 * Creates and configures Redis client using environment variables.
 */
export const redisProvider: Provider = {
  provide: REDIS_CLIENT,
  useFactory: (configService: ConfigService): Redis => {
    const redis = new Redis({
      host: configService.get<string>('REDIS_HOST', 'localhost'),
      port: configService.get<number>('REDIS_PORT', 6379),
      password: configService.get<string>('REDIS_PASSWORD'),
      db: configService.get<number>('REDIS_DB', 0),
      retryStrategy: (times: number) => {
        const delay = Math.min(times * 50, 2000);
        return delay;
      },
      maxRetriesPerRequest: 3,
      enableReadyCheck: true,
      lazyConnect: false,
    });

    // Handle Redis connection events
    redis.on('connect', () => {
      console.log('Redis client connected');
    });

    redis.on('error', (err) => {
      console.error('Redis client error:', err);
    });

    redis.on('close', () => {
      console.log('Redis client connection closed');
    });

    return redis;
  },
  inject: [ConfigService],
};
