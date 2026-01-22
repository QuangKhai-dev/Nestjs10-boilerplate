# Pipes Directory

Thư mục này chứa các **Custom Pipes** cho validation và transformation.

## Cấu trúc

```
pipes/
  parse-int.pipe.ts
  parse-enum.pipe.ts
  validation.pipe.ts
  ...
```

## Best Practices

1. **Pipe types:**
   - **Validation Pipes**: Validate data
   - **Transformation Pipes**: Transform data format
   - **Parse Pipes**: Parse query params, route params

2. **Pipe structure:**
   ```typescript
   import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';

   @Injectable()
   export class ParseIntPipe implements PipeTransform<string, number> {
     transform(value: string, metadata: ArgumentMetadata): number {
       const val = parseInt(value, 10);
       if (isNaN(val)) {
         throw new BadRequestException('Validation failed');
       }
       return val;
     }
   }
   ```

3. **Sử dụng:**
   ```typescript
   @Get(':id')
   findOne(@Param('id', ParseIntPipe) id: number) {
     // id is automatically parsed to number
   }

   @Get()
   findAll(@Query('page', ParseIntPipe) page: number) {
     // page is automatically parsed to number
   }
   ```

4. **Common pipes:**
   - `ParseIntPipe` - Parse string to number
   - `ParseEnumPipe` - Parse and validate enum
   - `ParseUUIDPipe` - Parse UUID
   - `ParseDatePipe` - Parse date string

## Lưu ý

- NestJS đã có sẵn một số pipes: `ParseIntPipe`, `ParseUUIDPipe`, etc.
- Chỉ tạo custom pipes khi cần logic đặc biệt

## Ví dụ

Xem các pipe mẫu trong các file.
