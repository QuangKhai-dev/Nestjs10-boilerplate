# Common Directory

Thư mục này chứa các **thành phần dùng chung toàn hệ thống** theo nguyên lý Clean Architecture.

## Cấu trúc

```
common/
├── decorators/         # Custom decorators (ví dụ: @GetUser, @ThrottleLogin)
├── filters/            # Exception filters (xử lý lỗi tập trung)
├── guards/             # Authentication/Authorization guards
├── interceptors/       # Logging, Transform response interceptors
├── middleware/         # Custom middlewares
├── pipes/              # Custom pipes (validation, transformation)
├── utils/              # Helper functions
└── constants/          # Constants (throttle limits, etc.)
```

## Best Practices

1. **Tất cả shared code đặt trong `common/`**
   - Decorators, filters, guards, interceptors, pipes, utils
   - Dùng chung giữa nhiều modules

2. **Module-specific code đặt trong module đó**
   - Ví dụ: `modules/users/guards/` nếu guard chỉ dùng cho users module

3. **Naming conventions:**
   - Files: `*.decorator.ts`, `*.filter.ts`, `*.guard.ts`, etc.
   - Classes: `GetUserDecorator`, `HttpExceptionFilter`, `JwtAuthGuard`

4. **Import paths:**
   ```typescript
   import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
   import { HttpExceptionFilter } from '@/common/filters/http-exception.filter';
   import { LoggingInterceptor } from '@/common/interceptors/logging.interceptor';
   ```

## Subdirectories

- **decorators/**: Custom decorators (đã có throttle decorators)
- **filters/**: Exception filters (xem README.exception-filter.md)
- **guards/**: Authentication & Authorization guards
- **interceptors/**: Request/Response interceptors
- **middleware/**: Custom Express middlewares
- **pipes/**: Custom validation/transformation pipes
- **utils/**: Utility functions
- **constants/**: Shared constants

## Lưu ý

- Code trong `common/` phải là **pure functions** hoặc **stateless**
- Không nên có business logic trong `common/`
- Chỉ chứa infrastructure/technical code
