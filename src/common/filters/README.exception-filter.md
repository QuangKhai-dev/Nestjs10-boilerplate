# HttpExceptionFilter - Giải Thích & Hướng Dẫn

## 📖 HttpExceptionFilter là gì?

**HttpExceptionFilter** là một **Global Exception Filter** trong NestJS, có nhiệm vụ:
- Bắt tất cả exceptions/errors xảy ra trong ứng dụng
- Format response trước khi trả về client
- Đảm bảo response format nhất quán
- Ẩn thông tin nhạy cảm ở production
- Tự động log errors

## 🔄 Cách hoạt động

```
┌─────────┐
│ Request │
└────┬────┘
     │
     ▼
┌──────────────┐
│  Controller  │ ──┐
└──────────────┘   │
                   │ Exception xảy ra
┌──────────────┐   │
│   Service    │ ──┘
└──────────────┘
     │
     ▼
┌──────────────────────┐
│ HttpExceptionFilter  │ ← Bắt exception ở đây
│  (Global Filter)     │
└──────────┬───────────┘
           │
           ▼ Format response
┌──────────────────────┐
│   JSON Response      │
│   (Chuẩn hóa)        │
└──────────────────────┘
```

## 💡 Tại sao cần HttpExceptionFilter?

### 1. **Response Format Nhất Quán**

**Không có filter:**
```json
// Validation error
{
  "statusCode": 400,
  "message": ["email must be an email", "password should not be empty"]
}

// Not found error
{
  "statusCode": 404,
  "message": "User not found"
}

// Server error
{
  "statusCode": 500,
  "message": "Internal server error"
}
```

**Có filter (chuẩn hóa):**
```json
// Tất cả errors đều có format giống nhau
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request",
  "timestamp": "2026-01-22T10:30:00.000Z",
  "path": "/api/users",
  "details": ["email must be an email", "password should not be empty"]
}
```

### 2. **Bảo Mật - Ẩn Stack Trace**

**Production (không có filter):**
```json
{
  "statusCode": 500,
  "message": "Internal server error",
  "stack": "Error: Cannot read property 'id' of undefined\n    at UserService.findById..."
}
```
⚠️ **Nguy hiểm**: Lộ thông tin code structure

**Production (có filter):**
```json
{
  "success": false,
  "statusCode": 500,
  "message": "Internal server error",
  "timestamp": "2026-01-22T10:30:00.000Z",
  "path": "/api/users/123"
}
```
✅ **An toàn**: Không lộ stack trace

### 3. **Tự Động Log Errors**

Filter tự động log tất cả errors:
```typescript
// Tự động log khi exception xảy ra
logger.error('Exception caught', {
  statusCode: 500,
  message: error.message,
  stack: error.stack, // Chỉ log trong development
  path: request.url,
  method: request.method,
});
```

### 4. **Dễ Debug**

Response có đầy đủ thông tin:
- `timestamp`: Thời gian xảy ra lỗi
- `path`: Endpoint bị lỗi
- `method`: HTTP method
- `details`: Chi tiết lỗi (validation errors, etc.)

## 🎯 Use Cases

### 1. **Validation Errors**
```typescript
// Controller
@Post('users')
async create(@Body() dto: CreateUserDto) {
  // ValidationPipe tự động throw BadRequestException
  // Filter sẽ format response
}
```

### 2. **Not Found Errors**
```typescript
// Service
async findById(id: number) {
  const user = await this.userRepository.findOne({ where: { id } });
  if (!user) {
    throw new NotFoundException('User not found');
  }
  return user;
}
// Filter format: { success: false, statusCode: 404, message: "User not found", ... }
```

### 3. **Business Logic Errors**
```typescript
// Service
async transferMoney(fromId: number, toId: number, amount: number) {
  if (amount <= 0) {
    throw new BadRequestException('Amount must be greater than 0');
  }
  // ...
}
```

### 4. **Unexpected Errors**
```typescript
// Service
async processPayment() {
  try {
    // Some code
  } catch (error) {
    // Filter sẽ bắt và format tất cả unexpected errors
    throw error; // Hoặc throw new InternalServerErrorException()
  }
}
```

## 📝 Response Format Mẫu

### Success Response (không qua filter)
```json
{
  "data": { ... },
  "message": "Success"
}
```

### Error Response (qua filter)
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request",
  "timestamp": "2026-01-22T10:30:00.000Z",
  "path": "/api/users",
  "details": [
    "email must be an email",
    "password should not be empty"
  ]
}
```

## 🔧 Implementation Options

### Option 1: Simple Filter (Cơ bản)
- Format response đơn giản
- Ẩn stack trace ở production
- Log errors

### Option 2: Advanced Filter (Nâng cao)
- Format response chi tiết
- Phân loại errors (validation, business, system)
- Custom error codes
- Request ID tracking
- Error reporting (Sentry, etc.)

## ⚠️ Lưu ý

1. **Không nên log sensitive data** (passwords, tokens, etc.)
2. **Production**: Ẩn stack trace, chỉ log
3. **Development**: Có thể hiển thị stack trace để debug
4. **Rate limiting errors**: Không nên format quá chi tiết (có thể bị abuse)

## 🚀 Khi nào nên implement?

- ✅ **Nên implement ngay**: Nếu muốn response format nhất quán
- ✅ **Nên implement**: Khi chuẩn bị deploy production
- ✅ **Nên implement**: Khi có nhiều endpoints và cần error handling tập trung

## 📚 Tài liệu tham khảo

- [NestJS Exception Filters](https://docs.nestjs.com/exception-filters)
- [NestJS Built-in HTTP Exceptions](https://docs.nestjs.com/exception-filters#built-in-http-exceptions)

---

**Kết luận**: HttpExceptionFilter là một best practice quan trọng để có error handling nhất quán và bảo mật. Nên implement sớm trong dự án.
