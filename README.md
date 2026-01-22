# NestJS Boilerplate - Production Ready

> A production-ready NestJS boilerplate following **Clean Architecture** and **Module-based Architecture** principles (2026).

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Scripts](#-scripts)
- [Architecture](#-architecture)
- [Best Practices](#-best-practices)

## ✨ Features

### Core Features
- ✅ **NestJS 10.4** - Modern Node.js framework
- ✅ **TypeScript 5.7** - Type-safe development
- ✅ **Express** - HTTP server
- ✅ **Global API Prefix** - All routes under `/api`

### Security
- ✅ **Helmet** - Security headers middleware
- ✅ **CORS** - Cross-Origin Resource Sharing configured
- ✅ **Throttler** - Rate limiting & brute force protection
  - Global: 100 requests/minute
  - Login: 5 requests/minute
  - Register: 3 requests/minute
  - Password Reset: 3 requests/hour

### Database & Caching
- ✅ **TypeORM** - Type-safe ORM
- ✅ **MySQL 8.0** - Relational database
- ✅ **Redis 7** - Caching & session storage
- ✅ **Database Migrations** - Version control for schema
- ✅ **Database Seeds** - Sample data for development

### API Documentation
- ✅ **Swagger/OpenAPI** - Interactive API documentation
- ✅ **Auto-generated docs** - From decorators and DTOs
- ✅ **Accessible at** `/api/swagger`

### Validation & Transformation
- ✅ **class-validator** - DTO validation
- ✅ **class-transformer** - Object transformation
- ✅ **Global ValidationPipe** - Automatic validation

### Logging & Monitoring
- ✅ **Pino** - Fast, structured logging
  - JSON logs in production
  - Pretty logs in development
  - Automatic request/response logging
- ✅ **Health Checks** - Application & dependencies monitoring
  - Overall health: `/api/health`
  - Database health: `/api/health/db`
  - Redis health: `/api/health/redis`

### Development Tools
- ✅ **ESLint** - Code linting
- ✅ **Prettier** - Code formatting
- ✅ **TypeScript** - Type checking
- ✅ **Hot Reload** - Development watch mode

## 🛠 Tech Stack

### Core
- **NestJS** `^10.4.0` - Progressive Node.js framework
- **TypeScript** `^5.7.3` - Typed JavaScript
- **Express** - Web framework

### Database
- **TypeORM** `^0.3.20` - ORM
- **MySQL2** `^3.11.5` - MySQL driver

### Caching
- **ioredis** `^5.4.1` - Redis client

### Security
- **Helmet** `^8.0.0` - Security headers
- **@nestjs/throttler** `^5.1.1` - Rate limiting

### Documentation
- **@nestjs/swagger** `^7.4.2` - API documentation

### Logging
- **nestjs-pino** `^4.0.0` - Pino logger integration
- **pino-pretty** `^11.2.2` - Pretty logs for development

### Monitoring
- **@nestjs/terminus** `^10.2.3` - Health checks

### Validation
- **class-validator** `^0.14.1` - Validation decorators
- **class-transformer** `^0.5.1` - Object transformation

## 📁 Project Structure

```
src/
├── main.ts                    # Application entry point
├── app.module.ts              # Root module
├── app.controller.ts          # Root controller
├── app.service.ts             # Root service
│
├── common/                    # Shared components
│   ├── decorators/            # Custom decorators
│   ├── filters/               # Exception filters
│   ├── guards/                # Auth guards
│   ├── interceptors/          # Request/Response interceptors
│   ├── middleware/           # Custom middlewares
│   ├── pipes/                 # Custom pipes
│   ├── utils/                 # Helper functions
│   ├── constants/             # Constants
│   └── dto/                   # Shared DTOs
│
├── config/                    # System configuration
│   └── README.md
│
├── database/                  # Database management
│   ├── database.module.ts     # Database module
│   ├── migrations/            # TypeORM migrations
│   └── seeds/                 # Database seeds
│
├── modules/                   # Business logic (Domain)
│   ├── auth/                  # Authentication module
│   ├── users/                 # Users module
│   └── ...                    # Other modules
│
├── health/                    # Health check endpoints
│   └── health.controller.ts
│
└── redis/                     # Redis configuration
    ├── redis.module.ts
    └── redis.provider.ts
```

> 📖 See [PROJECT_STRUCTURE.md](./src/PROJECT_STRUCTURE.md) for detailed structure guide.

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.x
- Docker & Docker Compose
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd be-tptt/backend
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start Docker services**
   ```bash
   docker-compose up -d
   ```

5. **Start the application**
   ```bash
   # Development
   npm run start:dev

   # Production
   npm run build
   npm run start:prod
   ```

6. **Access the application**
   - API: `http://localhost:3003/api`
   - Swagger: `http://localhost:3003/api/swagger`
   - Health Check: `http://localhost:3003/api/health`

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
DB_DATABASE=thucphamtantai_db

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# Application Configuration
PORT=3003
NODE_ENV=development

# CORS Configuration (optional)
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

> ⚠️ **Important**: Never commit `.env` file to version control.

## 📚 API Documentation

### Swagger UI

Access interactive API documentation at:
```
http://localhost:3003/api/swagger
```

### Health Check Endpoints

- **Overall Health**: `GET /api/health`
- **Database Health**: `GET /api/health/db`
- **Redis Health**: `GET /api/health/redis`

### Test Endpoints

- **Redis Test**: `GET /api/redis/test`
- **Hello World**: `GET /api`

## 📜 Scripts

```bash
# Development
npm run start:dev          # Start in watch mode
npm run start:debug         # Start in debug mode

# Production
npm run build               # Build for production
npm run start:prod          # Start production server

# Code Quality
npm run lint                # Run ESLint
npm run format              # Format code with Prettier
```

## 🏗 Architecture

This boilerplate follows **Clean Architecture** principles:

### Layers

1. **Presentation Layer** (`controllers/`)
   - Handle HTTP requests/responses
   - Input validation via DTOs
   - Route definitions

2. **Application Layer** (`services/`)
   - Business logic
   - Domain rules
   - Use case orchestration

3. **Domain Layer** (`entities/`, `interfaces/`)
   - Domain models
   - Business entities
   - Type definitions

4. **Infrastructure Layer** (`database/`, `redis/`, `common/`)
   - Database access
   - External services
   - Technical implementations

### Module Structure

Each module is a **bounded context** with:
- `dto/` - Data Transfer Objects
- `entities/` - Database entities
- `interfaces/` - TypeScript types
- `*.controller.ts` - HTTP layer
- `*.service.ts` - Business logic
- `*.module.ts` - Module definition

## 💡 Best Practices

### Code Organization

- ✅ **Separation of Concerns** - Each layer has a single responsibility
- ✅ **DRY Principle** - Shared code in `common/`
- ✅ **Module-based** - Features organized in modules
- ✅ **Type Safety** - Full TypeScript support

### Security

- ✅ **Helmet** - Security headers
- ✅ **CORS** - Configured for frontend
- ✅ **Rate Limiting** - Protection against abuse
- ✅ **Input Validation** - DTO validation on all endpoints

### Performance

- ✅ **Redis Caching** - Fast data access
- ✅ **Connection Pooling** - Database optimization
- ✅ **Structured Logging** - Efficient log processing

### Development

- ✅ **Hot Reload** - Fast development cycle
- ✅ **Type Safety** - Catch errors at compile time
- ✅ **Code Formatting** - Consistent code style
- ✅ **Linting** - Code quality checks

## 📖 Documentation

- [Project Structure](./src/PROJECT_STRUCTURE.md) - Detailed structure guide
- [Modules Guide](./src/modules/README.md) - How to create modules
- [Common Components](./src/common/README.md) - Shared components guide
- [Database Guide](./src/database/README.md) - Database management
- [Config Guide](./src/config/README.md) - Configuration management
- [Boilerplate Checklist](./BOILERPLATE_CHECKLIST.md) - Feature checklist

## 🔧 Configuration

### Database

- TypeORM with MySQL
- Auto-sync in development (disabled in production)
- Migrations support
- Connection pooling

### Redis

- Global module (available everywhere)
- Connection retry strategy
- Event logging

### Logging

- **Development**: Pretty logs with colors
- **Production**: JSON logs for log aggregation
- Automatic request/response logging

## 🐳 Docker

### Services

- **MySQL 8.0** - Database
- **Redis 7** - Cache

### Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Restart a service
docker-compose restart mysql
```

## 🧪 Testing

> ⚠️ Test files have been removed as per project requirements.

For production projects, consider adding:
- Unit tests (Jest)
- E2E tests (Supertest)
- Integration tests

## 📝 License

UNLICENSED - Private project

## 🤝 Contributing

This is a boilerplate project. Customize it according to your needs.

## 📞 Support

For questions and issues, please refer to:
- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- Project documentation in `src/` directories

---

**Built with ❤️ using NestJS**
