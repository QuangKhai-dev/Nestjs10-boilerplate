import { Controller, Get, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import {
  HealthCheckService,
  HealthCheck,
  TypeOrmHealthIndicator,
  MemoryHealthIndicator,
} from '@nestjs/terminus';
import { REDIS_CLIENT } from '../redis/redis.provider';
import Redis from 'ioredis';

/**
 * Health check controller.
 * Provides endpoints to monitor application and dependencies health.
 * Useful for load balancers, monitoring tools, and Kubernetes probes.
 */
@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: TypeOrmHealthIndicator,
    private readonly memory: MemoryHealthIndicator,
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
  ) {}

  /**
   * Overall health check endpoint.
   * GET /api/health
   * Checks database, Redis, and memory health.
   */
  @Get()
  @HealthCheck()
  @ApiOperation({ summary: 'Check overall application health' })
  @ApiResponse({ status: 200, description: 'Application is healthy' })
  @ApiResponse({ status: 503, description: 'Application is unhealthy' })
  check() {
    return this.health.check([
      // Check database connection
      () => this.db.pingCheck('database'),
      // Check Redis connection
      async () => {
        try {
          const result = await this.redis.ping();
          if (result === 'PONG') {
            return { redis: { status: 'up' } };
          }
          throw new Error('Redis ping failed');
        } catch (error) {
          throw new Error(`Redis health check failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      },
      // Check memory usage (warn if above 1.5GB)
      () => this.memory.checkHeap('memory_heap', 1500 * 1024 * 1024),
      // Check RSS memory (warn if above 1.5GB)
      () => this.memory.checkRSS('memory_rss', 1500 * 1024 * 1024),
    ]);
  }

  /**
   * Database health check endpoint.
   * GET /api/health/db
   * Checks only database connection.
   */
  @Get('db')
  @HealthCheck()
  @ApiOperation({ summary: 'Check database health' })
  @ApiResponse({ status: 200, description: 'Database is healthy' })
  @ApiResponse({ status: 503, description: 'Database is unhealthy' })
  checkDb() {
    return this.health.check([() => this.db.pingCheck('database')]);
  }

  /**
   * Redis health check endpoint.
   * GET /api/health/redis
   * Checks only Redis connection.
   */
  @Get('redis')
  @HealthCheck()
  @ApiOperation({ summary: 'Check Redis health' })
  @ApiResponse({ status: 200, description: 'Redis is healthy' })
  @ApiResponse({ status: 503, description: 'Redis is unhealthy' })
  checkRedis() {
    return this.health.check([
      async () => {
        try {
          const result = await this.redis.ping();
          if (result === 'PONG') {
            return { redis: { status: 'up' } };
          }
          throw new Error('Redis ping failed');
        } catch (error) {
          throw new Error(`Redis health check failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      },
    ]);
  }
}
