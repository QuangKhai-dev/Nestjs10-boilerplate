# Redis Module Usage Guide

## Overview

Redis module đã được cấu hình sử dụng `ioredis` trực tiếp. Module này là **global**, nên bạn có thể inject Redis client ở bất kỳ module nào.

## Cách sử dụng

### 1. Inject Redis Client trong Service

```typescript
import { Injectable, Inject } from '@nestjs/common';
import { REDIS_CLIENT } from '../redis/redis.provider';
import Redis from 'ioredis';

@Injectable()
export class YourService {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}

  async setCache(key: string, value: string, ttl: number = 3600) {
    await this.redis.setex(key, ttl, value);
  }

  async getCache(key: string): Promise<string | null> {
    return await this.redis.get(key);
  }

  async deleteCache(key: string) {
    await this.redis.del(key);
  }
}
```

### 2. Sử dụng trong Controller

```typescript
import { Controller, Get, Inject } from '@nestjs/common';
import { REDIS_CLIENT } from '../redis/redis.provider';
import Redis from 'ioredis';

@Controller('cache')
export class CacheController {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}

  @Get('test')
  async testCache() {
    await this.redis.set('test-key', 'test-value', 'EX', 60);
    const value = await this.redis.get('test-key');
    return { value };
  }
}
```

### 3. Các thao tác Redis phổ biến

```typescript
// String operations
await redis.set('key', 'value');
await redis.setex('key', 60, 'value'); // Set with expiration (60 seconds)
await redis.get('key');
await redis.del('key');

// Hash operations
await redis.hset('user:1', 'name', 'John', 'age', '30');
await redis.hgetall('user:1');
await redis.hget('user:1', 'name');

// List operations
await redis.lpush('list', 'item1', 'item2');
await redis.rpop('list');

// Set operations
await redis.sadd('set', 'member1', 'member2');
await redis.smembers('set');

// Sorted Set operations
await redis.zadd('sorted-set', 1, 'member1', 2, 'member2');
await redis.zrange('sorted-set', 0, -1);

// Expiration
await redis.expire('key', 3600); // Expire in 1 hour
await redis.ttl('key'); // Get time to live
```

## Environment Variables

Đảm bảo file `.env` có các biến sau:

```env
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0
```

## Lưu ý

- Redis module là **global**, không cần import vào module khác
- Redis client tự động kết nối khi app khởi động
- Có retry strategy tự động khi connection bị lỗi
- Logs connection events để debug
