import { Module, Global } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { redisProvider, REDIS_CLIENT } from './redis.provider';

/**
 * Redis module for caching, session storage, and real-time features.
 * Uses ioredis directly for Redis connection.
 * This module is global, so Redis client can be injected in any module.
 *
 * Usage:
 * @example
 * constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}
 */
@Global()
@Module({
  imports: [ConfigModule],
  providers: [redisProvider],
  exports: [REDIS_CLIENT],
})
export class RedisModule {}
