# Modules Directory

Thư mục này chứa các **feature modules** của ứng dụng theo nguyên lý **Clean Architecture** và **Module-based Architecture**.

## Cấu trúc Module

Mỗi module nên có cấu trúc như sau:

```
modules/
  users/
    ├── dto/                  # Data Transfer Objects (Validation)
    │   ├── create-user.dto.ts
    │   ├── update-user.dto.ts
    │   └── user-response.dto.ts
    │
    ├── entities/             # Database Entities (TypeORM)
    │   └── user.entity.ts
    │
    ├── interfaces/           # TypeScript interfaces/types
    │   └── user.interface.ts
    │
    ├── guards/               # Module-specific guards (nếu có)
    │   └── user-owner.guard.ts
    │
    ├── users.controller.ts   # HTTP layer (API endpoints)
    ├── users.service.ts      # Business logic layer
    └── users.module.ts       # Module definition
```

## Best Practices

### 1. **Mỗi module là một feature domain độc lập**

- **Auth module**: Xử lý authentication/authorization
- **Users module**: Quản lý users
- **Products module**: Quản lý sản phẩm
- Mỗi module có thể có: dto/, entities/, interfaces/, guards/, strategies/

### 2. **Module Structure (Clean Architecture)**

- **DTOs** (`dto/`): Input/Output validation, data transformation
- **Entities** (`entities/`): Database models (TypeORM entities)
- **Interfaces** (`interfaces/`): TypeScript type definitions
- **Controller** (`*.controller.ts`): HTTP layer, handle requests/responses
- **Service** (`*.service.ts`): Business logic, domain logic
- **Module** (`*.module.ts`): Module definition, dependency injection

### 3. **Shared vs Module-specific**

- **Shared code** → Đặt trong `common/`
  - Guards, interceptors, pipes dùng chung
  - Utils, decorators dùng chung

- **Module-specific code** → Đặt trong module đó
  - DTOs, entities, interfaces của module
  - Guards, strategies chỉ dùng trong module đó

### 4. **Import vào AppModule:**

```typescript
@Module({
  imports: [AuthModule, UsersModule, ProductsModule],
})
export class AppModule {}
```

## Ví dụ: Users Module

```typescript
// modules/users/users.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Export để dùng trong module khác
})
export class UsersModule {}
```

```typescript
// modules/users/users.controller.ts
import { Controller, Get, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }
}
```

```typescript
// modules/users/users.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.userRepository.create(createUserDto);
    return this.userRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }
}
```

## Tạo Module Mới

Sử dụng NestJS CLI:

```bash
# Tạo module
nest g module modules/users

# Tạo controller
nest g controller modules/users

# Tạo service
nest g service modules/users

# Tạo entity
nest g class modules/users/entities/user.entity

# Tạo DTO
nest g class modules/users/dto/create-user.dto
```

## Lưu ý

1. **Separation of Concerns**
   - Controller: Chỉ handle HTTP requests/responses
   - Service: Chứa business logic
   - Entity: Database model

2. **Dependency Injection**
   - Services inject vào Controllers
   - Repositories inject vào Services
   - Use `@InjectRepository()` cho TypeORM

3. **Module Exports**
   - Export services nếu cần dùng trong module khác
   - Export entities nếu cần dùng trong module khác

4. **DTOs & Validation**
   - DTOs trong `dto/` của module
   - Sử dụng `class-validator` decorators
   - ValidationPipe tự động validate

## References

- [NestJS Modules](https://docs.nestjs.com/modules)
- [NestJS Controllers](https://docs.nestjs.com/controllers)
- [NestJS Providers](https://docs.nestjs.com/providers)
