# Config Directory

Thư mục này chứa các **cấu hình hệ thống** (Environment, Database, Redis, etc.).

## Cấu trúc

```
config/
├── database.config.ts      # Database configuration
├── redis.config.ts         # Redis configuration
├── app.config.ts          # Application configuration
└── swagger.config.ts      # Swagger configuration
```

## Best Practices

1. **Tách cấu hình theo từng service**
   - `database.config.ts` - TypeORM config
   - `redis.config.ts` - Redis config
   - `app.config.ts` - App settings

2. **Sử dụng ConfigService từ @nestjs/config**
   ```typescript
   import { ConfigService } from '@nestjs/config';
   
   export const getDatabaseConfig = (configService: ConfigService) => ({
     type: 'mysql',
     host: configService.get<string>('DB_HOST'),
     // ...
   });
   ```

3. **Export configuration functions**
   - Functions để dùng trong `forRootAsync()`
   - Dễ test và maintain

## Ví dụ

Xem các file config mẫu trong thư mục này.
