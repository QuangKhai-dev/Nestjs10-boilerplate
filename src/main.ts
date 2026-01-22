import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS (Cross-Origin Resource Sharing).
  // Allows frontend applications from different origins to access this API.
  // Configure allowed origins, methods, and headers based on your frontend requirements.
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(',') || '*', // Allow all origins in development, specify in production
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // Allow cookies/credentials
  });

  // Enable Helmet security middleware.
  // Helmet helps protect the app from well-known web vulnerabilities by setting HTTP headers.
  // It sets various security headers like X-Content-Type-Options, X-Frame-Options, etc.
  app.use(helmet());

  // Set global prefix for all routes.
  // All endpoints will be accessible at: http://domain/api/endpoint
  // Example: /users becomes /api/users
  const prefix = 'api';
  app.setGlobalPrefix(prefix);

  // Enable global validation for all incoming requests using class-validator.
  // - whitelist: strip properties that are not in DTOs.
  // - forbidNonWhitelisted: throw error when unknown properties are provided.
  // - transform: convert payloads to DTO instances and enable basic type conversion.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Configure Swagger API documentation.
  // Access Swagger UI at: http://localhost:3003/api/swagger (or PORT from .env)
  // Note: path is 'swagger' only, global prefix 'api' will be added automatically
  const config = new DocumentBuilder()
    .setTitle('TPTT API')
    .setDescription('API documentation for Thuc Pham Tan Tai application')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(`${prefix}/swagger`, app, document);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
