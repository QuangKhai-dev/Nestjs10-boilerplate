# Common DTOs

Thư mục này chứa các **DTOs dùng chung** giữa nhiều modules.

## Cấu trúc

```
common/dto/
  pagination.dto.ts      # Pagination query parameters
  response.dto.ts        # Standard API response format
  ...
```

## Best Practices

1. **DTOs dùng chung** → Đặt trong `common/dto/`
   - Pagination DTOs
   - Base response DTOs
   - Common validation DTOs

2. **DTOs theo module** → Đặt trong `modules/{module}/dto/`
   - User-specific DTOs
   - Product-specific DTOs

3. **Sử dụng:**
   ```typescript
   // Common DTO
   import { PaginationDto } from '@/common/dto/pagination.dto';

   // Module DTO
   import { CreateUserDto } from './dto/create-user.dto';
   ```

## Ví dụ

Xem `pagination.dto.ts` để tham khảo cấu trúc DTO.
