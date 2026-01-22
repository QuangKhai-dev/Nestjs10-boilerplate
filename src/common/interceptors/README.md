# Interceptors Directory

Thư mục này chứa các **Interceptors** để xử lý request/response.

## Cấu trúc

```
interceptors/
  logging.interceptor.ts
  transform.interceptor.ts
  timeout.interceptor.ts
  cache.interceptor.ts
  ...
```

## Best Practices

1. **Interceptor types:**
   - **Logging Interceptor**: Log requests/responses
   - **Transform Interceptor**: Transform response format
   - **Timeout Interceptor**: Set request timeout
   - **Cache Interceptor**: Cache responses
   - **Response Time Interceptor**: Measure response time

2. **Interceptor structure:**
   ```typescript
   import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
   import { Observable } from 'rxjs';
   import { tap } from 'rxjs/operators';

   @Injectable()
   export class LoggingInterceptor implements NestInterceptor {
     intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
       const request = context.switchToHttp().getRequest();
       const now = Date.now();

       return next.handle().pipe(
         tap(() => {
           console.log(`Request ${request.method} ${request.url} took ${Date.now() - now}ms`);
         }),
       );
     }
   }
   ```

3. **Sử dụng:**
   ```typescript
   // Controller level
   @Controller('users')
   @UseInterceptors(LoggingInterceptor)
   export class UsersController {}

   // Method level
   @Get()
   @UseInterceptors(CacheInterceptor)
   findAll() {}

   // Global
   app.useGlobalInterceptors(new LoggingInterceptor());
   ```

4. **Common interceptors:**
   - `LoggingInterceptor` - Log all requests
   - `TransformInterceptor` - Standardize response format
   - `TimeoutInterceptor` - Request timeout
   - `CacheInterceptor` - Response caching

## Ví dụ

Xem các interceptor mẫu trong các file.
