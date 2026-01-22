# Throttler Configuration Guide

## Overview

Throttler đã được cấu hình với:
- **Global limit**: 100 requests/phút cho tất cả endpoints
- **Custom decorators**: Sẵn sàng để dùng cho login/register/password reset

## Cách sử dụng

### 1. Global Protection (Đã bật tự động)

Tất cả endpoints đã được bảo vệ với limit 100 requests/phút. Không cần làm gì thêm.

### 2. Sử dụng Custom Decorators cho Login/Register

Khi tạo auth controller, import và dùng decorators:

```typescript
import { Controller, Post, Body } from '@nestjs/common';
import { ThrottleLogin, ThrottleRegister, ThrottlePasswordReset } from '../common/decorators/throttle.decorator';

@Controller('auth')
export class AuthController {
  // Login endpoint: 5 requests per minute
  @ThrottleLogin()
  @Post('login')
  async login(@Body() dto: LoginDto) {
    // Your login logic
  }

  // Register endpoint: 3 requests per minute
  @ThrottleRegister()
  @Post('register')
  async register(@Body() dto: RegisterDto) {
    // Your register logic
  }

  // Password reset: 3 requests per hour
  @ThrottlePasswordReset()
  @Post('password/reset')
  async requestPasswordReset(@Body() dto: PasswordResetDto) {
    // Your password reset logic
  }
}
```

### 3. Customize Limits

Nếu cần thay đổi limits, sửa trong `src/common/constants/throttle.constants.ts`:

```typescript
export const THROTTLE_LIMITS = {
  LOGIN: [5, 60], // [requests, seconds]
  // Change to [10, 60] for 10 requests per minute
};
```

### 4. Nâng cấp lên Redis Storage (Tùy chọn)

Nếu cần distributed rate limiting (nhiều server instances), có thể nâng cấp lên Redis:

1. Cài thêm: `npm install @nestjs/throttler-storage-redis`
2. Import `ThrottlerStorageRedisService` trong `app.module.ts`
3. Inject Redis storage vào ThrottlerModule config

## Available Decorators

- `@ThrottleLogin()` - 5 requests/minute
- `@ThrottleRegister()` - 3 requests/minute
- `@ThrottlePasswordReset()` - 3 requests/hour
- `@ThrottleStrict()` - 30 requests/minute

## Error Response

Khi vượt quá limit, API sẽ trả về:
```json
{
  "statusCode": 429,
  "message": "ThrottlerException: Too Many Requests"
}
```
