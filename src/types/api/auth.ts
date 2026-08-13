/**
 * Authentication API Types
 *
 * Request and response types for all authentication endpoints
 */

import {
  BaseRequest,
  BaseResponse,
  BaseUser,
  BaseSession,
} from "./base";

// ============================================================================
// AUTHENTICATION REQUESTS
// ============================================================================

/**
 * POST /api/auth/login
 */
export interface LoginRequest extends BaseRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: BaseUser;
  token: string;
}

/**
 * POST /api/auth/register
 */
export interface RegisterRequest extends BaseRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface RegisterResponse {
  user: BaseUser;
  token: string;
}

/**
 * POST /api/auth/logout
 */
export interface LogoutRequest extends BaseRequest {
  // No additional fields needed - uses session cookie
}

export interface LogoutResponse {
  message: string;
}

/**
 * GET /api/auth/me
 */
export interface MeRequest extends BaseRequest {
  // No additional fields needed - uses session cookie
}

export interface UserResponse {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: "USER" | "ADMIN";
  bio: string | null;
}

// ============================================================================
// TYPED API RESPONSE WRAPPERS
// ============================================================================

export type LoginApiResponse = BaseResponse<LoginResponse>;
export type RegisterApiResponse = BaseResponse<RegisterResponse>;
export type LogoutApiResponse = BaseResponse<LogoutResponse>;
export type MeApiResponse = BaseResponse<UserResponse>;