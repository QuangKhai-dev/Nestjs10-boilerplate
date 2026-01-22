# Project Structure Guide - Clean Architecture + Module-based

Cấu trúc dự án NestJS theo **Clean Architecture** kết hợp với **Module-based Architecture** (2026).

## 📁 Cấu Trúc Thư Mục

```
src/
├── main.ts                    # Entry point của ứng dụng
├── app.module.ts              # Root module
├── app.controller.ts          # Root controller
├── app.service.ts             # Root service
│
├── common/                    # Các thành phần dùng chung toàn hệ thống
│   ├── decorators/            # Custom decorators (@GetUser, @ThrottleLogin)
│   ├── filters/               # Exception filters (xử lý lỗi tập trung)
│   ├── guards/                # Authentication/Authorization guards
│   ├── interceptors/          # Logging, Transform response interceptors
│   ├── middleware/           # Custom middlewares
│   ├── pipes/                 # Custom pipes (validation, transformation)
│   ├── utils/                 # Helper functions
│   └── constants/             # Constants (throttle limits, etc.)
│
├── config/                    # Cấu hình hệ thống
│   ├── database.config.ts     # Database configuration
│   ├── redis.config.ts        # Redis configuration
│   └── app.config.ts          # Application configuration
│
├── database/                  # Quản lý DB
│   ├── database.module.ts     # Database module
│   ├── migrations/            # TypeORM migrations
│   └── seeds/                 # Database seeds
│
├── modules/                   # Nơi chứa các logic nghiệp vụ chính (Domain)
│   ├── auth/                  # Module xác thực
│   │   ├── dto/               # Data Transfer Objects
│   │   ├── entities/          # Database Entities (nếu có)
│   │   ├── interfaces/        # TypeScript interfaces/types
│   │   ├── guards/            # Module-specific guards
│   │   ├── strategies/        # Passport strategies
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   │
│   ├── users/                 # Module người dùng
│   │   ├── dto/               # Data Transfer Objects (Validation)
│   │   ├── entities/          # Database Entities (TypeORM)
│   │   ├── interfaces/        # TypeScript interfaces/types
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   │
│   └── ...                    # Các module khác
│
├── health/                    # Health check endpoints
│   └── health.controller.ts
│
└── redis/                     # Redis configuration
    ├── redis.module.ts
    └── redis.provider.ts
```

## 🎯 Nguyên Lý Clean Architecture

### 1. **Separation of Concerns**
- **Common/**: Infrastructure code (guards, filters, interceptors)
- **Modules/**: Business logic (domain logic)
- **Config/**: Configuration
- **Database/**: Data access layer

### 2. **Dependency Rule**
- Modules không phụ thuộc vào `common/` implementation details
- `common/` chứa abstractions và utilities
- Business logic trong `modules/` độc lập với infrastructure

### 3. **Module Structure**
Mỗi module là một **bounded context**:
```
modules/users/
├── dto/              # Input/Output validation
├── entities/         # Database models
├── interfaces/       # Type definitions
├── users.controller.ts  # HTTP layer
├── users.service.ts     # Business logic
└── users.module.ts      # Module definition
```

## 📝 Naming Conventions

### Files
- `*.module.ts` - Module definition
- `*.controller.ts` - Controller
- `*.service.ts` - Service
- `*.entity.ts` - TypeORM entity
- `*.dto.ts` - Data Transfer Object
- `*.guard.ts` - Guard
- `*.interceptor.ts` - Interceptor
- `*.pipe.ts` - Pipe
- `*.filter.ts` - Exception filter
- `*.decorator.ts` - Custom decorator
- `*.interface.ts` - Interface
- `*.util.ts` - Utility

### Classes
- `UserModule` - Module
- `UserController` - Controller
- `UserService` - Service
- `User` - Entity
- `CreateUserDto` - DTO
- `JwtAuthGuard` - Guard
- `LoggingInterceptor` - Interceptor

## 🔗 Import Paths

### Absolute imports (recommended)
```typescript
// Common
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { HttpExceptionFilter } from '@/common/filters/http-exception.filter';

// Modules
import { UserService } from '@/modules/users/users.service';
import { CreateUserDto } from '@/modules/users/dto/create-user.dto';

// Config
import { getDatabaseConfig } from '@/config/database.config';
```

### Relative imports (within module)
```typescript
// Within users module
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';
```

## 📚 Best Practices

### 1. **Module Organization**
- Mỗi module = 1 feature domain
- Module có thể có: dto/, entities/, interfaces/, guards/, strategies/
- Shared code → `common/`

### 2. **DTOs & Entities**
- **DTOs**: Trong `modules/{module}/dto/` (module-specific)
- **Entities**: Trong `modules/{module}/entities/` (module-specific)
- Shared DTOs có thể đặt trong `common/dto/` nếu cần

### 3. **Guards, Interceptors, Pipes**
- **Shared**: Trong `common/guards/`, `common/interceptors/`, `common/pipes/`
- **Module-specific**: Trong `modules/{module}/guards/` nếu chỉ dùng trong module đó

### 4. **Configuration**
- Tất cả config trong `config/`
- Sử dụng `ConfigService` từ `@nestjs/config`
- Environment variables trong `.env`

## 🚀 Getting Started

### Tạo module mới:
```bash
nest g module modules/users
nest g controller modules/users
nest g service modules/users
```

### Tạo entity:
```bash
nest g class modules/users/entities/user.entity
```

### Tạo DTO:
```bash
nest g class modules/users/dto/create-user.dto
```

## 📖 Documentation

Xem README.md trong từng thư mục:
- `common/README.md` - Common components
- `modules/README.md` - Module structure
- `config/README.md` - Configuration
- `database/README.md` - Database management

## 🔄 Migration từ cấu trúc cũ

Nếu bạn đang migrate từ cấu trúc cũ:
1. Di chuyển guards, interceptors, pipes, utils vào `common/`
2. Di chuyển entities, dto vào từng module
3. Tạo `config/` cho configuration files
4. Cập nhật import paths

## 📚 References

- [NestJS Official Docs](https://docs.nestjs.com)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Module-based Architecture](https://docs.nestjs.com/modules)
