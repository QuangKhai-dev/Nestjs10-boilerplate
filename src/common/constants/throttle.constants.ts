/**
 * Throttle rate limit constants for different endpoints.
 * These constants define how many requests are allowed per time window.
 *
 * Format: [requests, timeWindowInSeconds]
 * Example: [5, 60] = 5 requests per 60 seconds (1 minute)
 */
export const THROTTLE_LIMITS = {
  // Global default: 100 requests per minute
  DEFAULT: [100, 60] as [number, number],

  // Authentication endpoints: stricter limits to prevent brute force
  LOGIN: [5, 60] as [number, number], // 5 login attempts per minute
  REGISTER: [3, 60] as [number, number], // 3 registrations per minute
  PASSWORD_RESET: [3, 3600] as [number, number], // 3 password resets per hour
  PASSWORD_RESET_CONFIRM: [5, 3600] as [number, number], // 5 confirmations per hour

  // API endpoints: moderate limits
  API_STANDARD: [60, 60] as [number, number], // 60 requests per minute
  API_STRICT: [30, 60] as [number, number], // 30 requests per minute

  // Public endpoints: more lenient
  PUBLIC: [200, 60] as [number, number], // 200 requests per minute
} as const;
