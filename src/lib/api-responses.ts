/**
 * Standardized API Response Builders
 *
 * These utilities ensure all API endpoints return consistent response formats
 * that follow the BaseResponse interface structure.
 */

import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { ZodError } from "zod";

import {
  BaseResponse,
  ErrorResponse,
  PaginatedResponse,
  HTTP_STATUS,
  ERROR_CODES,
} from "@/types/api/base";

// ============================================================================
// MAIN API RESPONSE BUILDER CLASS
// ============================================================================

export class ApiResponses {
  /**
   * Create a successful response
   */
  static success<T>(
    data: T,
    message?: string,
    status: number = HTTP_STATUS.OK,
  ): NextResponse {
    const response: BaseResponse<T> = {
      success: true,
      data,
      message,
      timestamp: new Date().toISOString(),
      requestId: randomUUID().split('-')[0],
    };

    return NextResponse.json(response, { status });
  }

  /**
   * Create a paginated response
   */
  static paginated<T>(
    data: T[],
    pagination: {
      page: number;
      limit: number;
      total: number;
    },
    message?: string,
  ): NextResponse {
    const totalPages = Math.ceil(pagination.total / pagination.limit);

    const response: PaginatedResponse<T> = {
      success: true,
      data,
      message,
      timestamp: new Date().toISOString(),
      requestId: randomUUID().split('-')[0],
      pagination: {
        ...pagination,
        totalPages,
        hasNext: pagination.page < totalPages,
        hasPrev: pagination.page > 1,
      },
    };

    return NextResponse.json(response);
  }

  /**
   * Create an error response
   */
  static error(
    error: string,
    status: number = HTTP_STATUS.BAD_REQUEST,
    errorCode?: string,
    details?: any,
  ): NextResponse {
    const response: ErrorResponse = {
      success: false,
      error,
      errorCode,
      details: process.env.NODE_ENV === "development" ? details : undefined,
      timestamp: new Date().toISOString(),
      requestId: randomUUID().split('-')[0],
    };

    return NextResponse.json(response, { status });
  }

  /**
   * Create a validation error response from Zod errors
   */
  static validationError(zodError: ZodError): NextResponse {
    const validationErrors = zodError.issues.map((err) => ({
      field: err.path.join("."),
      message: err.message,
      code: err.code,
    }));

    const response: ErrorResponse = {
      success: false,
      error: "Validation failed",
      errorCode: ERROR_CODES.VALIDATION_ERROR,
      validationErrors,
      timestamp: new Date().toISOString(),
      requestId: randomUUID().split('-')[0],
    };

    return NextResponse.json(response, { status: HTTP_STATUS.BAD_REQUEST });
  }

  /**
   * Create unauthorized response
   */
  static unauthorized(message: string = "Authentication required"): NextResponse {
    return this.error(message, HTTP_STATUS.UNAUTHORIZED, ERROR_CODES.UNAUTHORIZED);
  }

  /**
   * Create forbidden response
   */
  static forbidden(message: string = "Access denied"): NextResponse {
    return this.error(message, HTTP_STATUS.FORBIDDEN, ERROR_CODES.FORBIDDEN);
  }

  /**
   * Create not found response
   */
  static notFound(resource: string = "Resource"): NextResponse {
    return this.error(
      `${resource} not found`,
      HTTP_STATUS.NOT_FOUND,
      ERROR_CODES.RESOURCE_NOT_FOUND,
    );
  }

  /**
   * Create conflict response
   */
  static conflict(message: string): NextResponse {
    return this.error(message, HTTP_STATUS.CONFLICT, ERROR_CODES.RESOURCE_CONFLICT);
  }

  /**
   * Create internal server error response
   */
  static internalError(
    message: string = "Internal server error",
    details?: any,
  ): NextResponse {
    return this.error(
      message,
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      ERROR_CODES.INTERNAL_ERROR,
      details,
    );
  }

  /**
   * Create created response (for POST operations)
   */
  static created<T>(data: T, message?: string): NextResponse {
    return this.success(data, message, HTTP_STATUS.CREATED);
  }

  /**
   * Create no content response (for DELETE operations)
   */
  static noContent(): NextResponse {
    const response: BaseResponse<never> = {
      success: true,
      timestamp: new Date().toISOString(),
      requestId: randomUUID().split('-')[0],
    };

    return NextResponse.json(response, { status: HTTP_STATUS.NO_CONTENT });
  }
}

// ============================================================================
// ERROR HANDLING UTILITIES
// ============================================================================

/**
 * Handle common API errors with standardized responses
 */
export function handleApiError(error: unknown): NextResponse {
  console.error("API Error:", error);

  // Zod validation errors
  if (error instanceof ZodError) {
    return ApiResponses.validationError(error);
  }

  // Standard JavaScript errors
  if (error instanceof Error) {
    // Database connection errors
    if (error.message.includes("database") || error.message.includes("connection")) {
      return ApiResponses.internalError(
        "Database connection failed",
        error.message,
      );
    }

    // Authentication errors
    if (error.message.includes("token") || error.message.includes("auth")) {
      return ApiResponses.unauthorized(error.message);
    }

    // Generic error
    return ApiResponses.internalError(error.message, error.stack);
  }

  // Unknown error
  return ApiResponses.internalError("An unexpected error occurred");
}

// ============================================================================
// REQUEST VALIDATION UTILITIES
// ============================================================================

/**
 * Validate pagination parameters
 */
export function validatePagination(searchParams: URLSearchParams) {
  const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "10")));
  const sortBy = searchParams.get("sortBy") || "created_at";
  const sortOrder = (searchParams.get("sortOrder") || "desc") as "asc" | "desc";
  const search = searchParams.get("search") || "";

  return {
    page,
    limit,
    sortBy,
    sortOrder,
    search,
    offset: (page - 1) * limit,
  };
}

/**
 * Extract and validate numeric ID from URL params
 */
export function validateId(id: string): number {
  const numericId = parseInt(id);
  if (isNaN(numericId) || numericId <= 0) {
    throw new Error("Invalid ID format");
  }
  return numericId;
}

// ============================================================================
// RESPONSE TYPE GUARDS
// ============================================================================

/**
 * Check if response is successful
 */
export function isSuccessResponse<T>(
  response: BaseResponse<T>,
): response is BaseResponse<T> & { success: true; data: T } {
  return response.success === true;
}

/**
 * Check if response is an error
 */
export function isErrorResponse(
  response: BaseResponse<any>,
): response is ErrorResponse {
  return response.success === false;
}