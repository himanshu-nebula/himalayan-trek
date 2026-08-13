/**
 * Base API Types and Interfaces
 *
 * All API requests and responses should extend these base interfaces
 * to ensure consistency across the application.
 */

// ============================================================================
// BASE REQUEST INTERFACE
// ============================================================================

/**
 * Base interface that all API requests should extend
 */
export interface BaseRequest {
  // Common fields that might be present in requests
  clientId?: string;
  requestId?: string;
  timestamp?: string;
}

/**
 * Base interface for paginated requests
 */
export interface BasePaginatedRequest extends BaseRequest {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string;
}

// ============================================================================
// BASE RESPONSE INTERFACES
// ============================================================================

/**
 * Standard API response wrapper
 * All API responses should follow this structure
 */
export interface BaseResponse<T = any> {
  /** Whether the request was successful */
  success: boolean;
  /** Response data (only present on success) */
  data?: T;
  /** Error message (only present on failure) */
  error?: string;
  /** Optional success message */
  message?: string;
  /** Request timestamp */
  timestamp: string;
  /** Unique request identifier for debugging */
  requestId?: string;
}

/**
 * Paginated response wrapper
 */
export interface PaginatedResponse<T = any> extends BaseResponse<T[]> {
  pagination: {
    /** Current page number (1-based) */
    page: number;
    /** Items per page */
    limit: number;
    /** Total number of items */
    total: number;
    /** Total number of pages */
    totalPages: number;
    /** Whether there are more pages */
    hasNext: boolean;
    /** Whether there are previous pages */
    hasPrev: boolean;
  };
}

/**
 * Error response with detailed information
 */
export interface ErrorResponse extends BaseResponse<never> {
  success: false;
  error: string;
  /** Error code for programmatic handling */
  errorCode?: string;
  /** Detailed error information (development only) */
  details?: any;
  /** Validation errors */
  validationErrors?: Array<{
    field: string;
    message: string;
    code?: string;
  }>;
}

// ============================================================================
// AUTHENTICATION RESPONSE TYPES
// ============================================================================

/**
 * Base user data structure
 */
export interface BaseUser {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: "USER" | "ADMIN";
  bio: string | null;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Session/Auth token information
 */
export interface BaseSession {
  token: string;
  expiresAt: string;
  refreshToken?: string;
}

// ============================================================================
// HTTP STATUS CODES
// ============================================================================

export const HTTP_STATUS = {
  // Success
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,

  // Client Error
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,

  // Server Error
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

// ============================================================================
// COMMON ERROR CODES
// ============================================================================

export const ERROR_CODES = {
  // Authentication
  INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
  TOKEN_EXPIRED: "TOKEN_EXPIRED",
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",

  // Validation
  VALIDATION_ERROR: "VALIDATION_ERROR",
  MISSING_REQUIRED_FIELD: "MISSING_REQUIRED_FIELD",
  INVALID_FORMAT: "INVALID_FORMAT",

  // Resources
  RESOURCE_NOT_FOUND: "RESOURCE_NOT_FOUND",
  RESOURCE_ALREADY_EXISTS: "RESOURCE_ALREADY_EXISTS",
  RESOURCE_CONFLICT: "RESOURCE_CONFLICT",

  // General
  INTERNAL_ERROR: "INTERNAL_ERROR",
  DATABASE_ERROR: "DATABASE_ERROR",
  EXTERNAL_SERVICE_ERROR: "EXTERNAL_SERVICE_ERROR",
} as const;

// ============================================================================
// TYPE UTILITIES
// ============================================================================

/**
 * Extract data type from a response
 */
export type ResponseData<T> = T extends BaseResponse<infer U> ? U : never;

/**
 * Make all properties of T optional except for specified keys K
 */
export type PartialExcept<T, K extends keyof T> = Partial<T> & Pick<T, K>;

/**
 * API endpoint method types
 */
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/**
 * Generic API endpoint definition
 */
export interface ApiEndpoint<TRequest = any, TResponse = any> {
  method: HttpMethod;
  path: string;
  requestType?: TRequest;
  responseType?: TResponse;
  requiresAuth?: boolean;
  requiredRole?: "USER" | "ADMIN";
}