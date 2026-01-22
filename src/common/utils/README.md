# Utils Directory

Thư mục này chứa các **utility functions** và **helper functions**.

## Cấu trúc

```
utils/
  hash.util.ts
  date.util.ts
  string.util.ts
  file.util.ts
  validation.util.ts
  ...
```

## Best Practices

1. **Utility types:**
   - **Hash utilities**: Password hashing, token generation
   - **Date utilities**: Date formatting, timezone conversion
   - **String utilities**: String manipulation, formatting
   - **File utilities**: File upload, validation
   - **Validation utilities**: Custom validators

2. **Utility structure:**
   ```typescript
   // utils/hash.util.ts
   import * as bcrypt from 'bcrypt';

   export class HashUtil {
     static async hashPassword(password: string): Promise<string> {
       return bcrypt.hash(password, 10);
     }

     static async comparePassword(password: string, hash: string): Promise<boolean> {
       return bcrypt.compare(password, hash);
     }
   }
   ```

3. **Sử dụng:**
   ```typescript
   import { HashUtil } from '../utils/hash.util';

   const hashedPassword = await HashUtil.hashPassword('password123');
   ```

4. **Best practices:**
   - Functions nên là **pure functions** (không có side effects)
   - Export as **static methods** hoặc **functions**
   - Có thể tạo **classes** nếu cần state
   - Document với JSDoc comments

5. **Common utilities:**
   - `hash.util.ts` - Password hashing
   - `date.util.ts` - Date formatting
   - `string.util.ts` - String manipulation
   - `file.util.ts` - File operations
   - `validation.util.ts` - Custom validators

## Ví dụ

Xem các utility mẫu trong các file.
