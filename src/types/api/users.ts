/**
 * Users API Types
 *
 * Request and response types for all user management endpoints
 */

import {
  BaseRequest,
  BaseResponse,
  BasePaginatedRequest,
  PaginatedResponse,
  BaseUser,
} from "./base";

// ============================================================================
// USER DATA TYPES
// ============================================================================

/**
 * Extended user data with additional information
 */
export interface UserWithDetails extends BaseUser {
  createdAt: string;
  updatedAt?: string;
}

/**
 * User update data (partial fields)
 */
export interface UserUpdateData {
  firstName?: string;
  lastName?: string;
  bio?: string;
  role?: "USER" | "ADMIN";
}

// ============================================================================
// USER REQUESTS
// ============================================================================

/**
 * GET /api/users - Get all users (admin only)
 */
export interface GetUsersRequest extends BasePaginatedRequest {
  role?: "USER" | "ADMIN";
}

export interface GetUsersResponse {
  users: UserWithDetails[];
}

/**
 * GET /api/users/[id] - Get specific user
 */
export interface GetUserRequest extends BaseRequest {
  id: number;
}

export interface GetUserResponse extends UserWithDetails {}

/**
 * PATCH /api/users - Update current user profile
 */
export interface UpdateProfileRequest extends BaseRequest {
  firstName?: string;
  lastName?: string;
  bio?: string;
}

export interface UpdateProfileResponse {
  user: {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    bio?: string | null;
  };
}

/**
 * PUT /api/users/[id] - Update specific user (admin only)
 */
export interface UpdateUserRequest extends BaseRequest {
  id: number;
  firstName?: string;
  lastName?: string;
  bio?: string;
  role?: "USER" | "ADMIN";
}

export interface UpdateUserResponse {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  bio?: string | null;
  role: "USER" | "ADMIN";
}

/**
 * DELETE /api/users/[id] - Delete user (admin only)
 */
export interface DeleteUserRequest extends BaseRequest {
  id: number;
}

export interface DeleteUserResponse {
  deletedUserId: number;
}

// ============================================================================
// TYPED API RESPONSE WRAPPERS
// ============================================================================

export type GetUsersApiResponse = PaginatedResponse<UserWithDetails>;
export type GetUserApiResponse = BaseResponse<GetUserResponse>;
export type UpdateProfileApiResponse = BaseResponse<UpdateProfileResponse>;
export type UpdateUserApiResponse = BaseResponse<UpdateUserResponse>;
export type DeleteUserApiResponse = BaseResponse<DeleteUserResponse>;