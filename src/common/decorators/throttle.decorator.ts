import { applyDecorators } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { THROTTLE_LIMITS } from '../constants/throttle.constants';

/**
 * Decorator for login endpoints - limits to 5 requests per minute.
 * Use this on login/authentication endpoints to prevent brute force attacks.
 *
 * @example
 * @ThrottleLogin()
 * @Post('login')
 * async login(@Body() dto: LoginDto) { ... }
 */
export const ThrottleLogin = () =>
  applyDecorators(Throttle({ default: { limit: THROTTLE_LIMITS.LOGIN[0], ttl: THROTTLE_LIMITS.LOGIN[1] * 1000 } }));

/**
 * Decorator for register endpoints - limits to 3 requests per minute.
 * Use this on registration endpoints to prevent spam registrations.
 *
 * @example
 * @ThrottleRegister()
 * @Post('register')
 * async register(@Body() dto: RegisterDto) { ... }
 */
export const ThrottleRegister = () =>
  applyDecorators(
    Throttle({ default: { limit: THROTTLE_LIMITS.REGISTER[0], ttl: THROTTLE_LIMITS.REGISTER[1] * 1000 } }),
  );

/**
 * Decorator for password reset endpoints - limits to 3 requests per hour.
 * Use this on password reset request endpoints.
 *
 * @example
 * @ThrottlePasswordReset()
 * @Post('password/reset')
 * async requestPasswordReset(@Body() dto: PasswordResetDto) { ... }
 */
export const ThrottlePasswordReset = () =>
  applyDecorators(
    Throttle({
      default: { limit: THROTTLE_LIMITS.PASSWORD_RESET[0], ttl: THROTTLE_LIMITS.PASSWORD_RESET[1] * 1000 },
    }),
  );

/**
 * Decorator for strict API endpoints - limits to 30 requests per minute.
 * Use this on sensitive or resource-intensive endpoints.
 *
 * @example
 * @ThrottleStrict()
 * @Post('sensitive-operation')
 * async sensitiveOperation() { ... }
 */
export const ThrottleStrict = () =>
  applyDecorators(
    Throttle({ default: { limit: THROTTLE_LIMITS.API_STRICT[0], ttl: THROTTLE_LIMITS.API_STRICT[1] * 1000 } }),
  );
