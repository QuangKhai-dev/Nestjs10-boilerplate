# Guards Directory

Thư mục này chứa các **Guards** cho authentication và authorization.

## Cấu trúc

```
guards/
  jwt-auth.guard.ts
  roles.guard.ts
  api-key.guard.ts
  ...
```

## Best Practices

1. **Guard types:**
   - **Authentication Guards**: Kiểm tra user đã đăng nhập chưa
     - `JwtAuthGuard` - JWT token validation
     - `LocalAuthGuard` - Username/password validation
   
   - **Authorization Guards**: Kiểm tra quyền truy cập
     - `RolesGuard` - Role-based access control
     - `PermissionsGuard` - Permission-based access control

2. **Guard structure:**
   ```typescript
   import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
   import { Observable } from 'rxjs';

   @Injectable()
   export class JwtAuthGuard implements CanActivate {
     canActivate(
       context: ExecutionContext,
     ): boolean | Promise<boolean> | Observable<boolean> {
       const request = context.switchToHttp().getRequest();
       // Validate JWT token
       return true; // or false
     }
   }
   ```

3. **Sử dụng:**
   ```typescript
   @Controller('users')
   @UseGuards(JwtAuthGuard)
   export class UsersController {
     // All endpoints require authentication
   }

   @Get('profile')
   @UseGuards(JwtAuthGuard, RolesGuard)
   @Roles('admin', 'user')
   getProfile() {
     // Requires authentication + admin/user role
   }
   ```

4. **Global guards:**
   - Đăng ký trong `app.module.ts`:
     ```typescript
     {
       provide: APP_GUARD,
       useClass: JwtAuthGuard,
     }
     ```

## Ví dụ

Xem các guard mẫu trong các file.
