import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { REDIS_CLIENT } from './redis/redis.provider';
import Redis from 'ioredis';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  /**
   * Test Redis connection endpoint.
   * GET /api/redis/test
   * Returns Redis connection status and test operations.
   */
  @Get('redis/test')
  async testRedis() {
    try {
      // Test 1: Ping Redis
      const pingResult = await this.redis.ping();
      
      // Test 2: Set a test key
      await this.redis.setex('test:connection', 60, 'connected');
      
      // Test 3: Get the test key
      const testValue = await this.redis.get('test:connection');
      
      // Test 4: Get Redis info
      const info = await this.redis.info('server');
      const redisVersion = info.split('\n').find((line) => line.startsWith('redis_version:'))?.split(':')[1]?.trim();
      
      // Test 5: Check connection status
      const status = this.redis.status;
      
      return {
        success: true,
        message: 'Redis connection is working!',
        tests: {
          ping: pingResult === 'PONG' ? 'OK' : 'FAILED',
          setGet: testValue === 'connected' ? 'OK' : 'FAILED',
          status: status,
          redisVersion: redisVersion || 'unknown',
        },
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        message: 'Redis connection failed',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
      };
    }
  }
}
