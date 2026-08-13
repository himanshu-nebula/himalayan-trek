/**
 * API Types Index
 *
 * Central export for all API type definitions
 */

// Base types
export * from "./base";

// Authentication types
export * from "./auth";

// User management types
export * from "./users";

// ============================================================================
// API ENDPOINT REGISTRY
// ============================================================================

/**
 * Registry of all API endpoints with their types
 * This helps Claude Code understand the complete API structure
 */
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: {
      method: "POST" as const,
      path: "/api/auth/login",
      requiresAuth: false,
    },
    REGISTER: {
      method: "POST" as const,
      path: "/api/auth/register",
      requiresAuth: false,
    },
    LOGOUT: {
      method: "POST" as const,
      path: "/api/auth/logout",
      requiresAuth: true,
    },
    ME: {
      method: "GET" as const,
      path: "/api/auth/me",
      requiresAuth: true,
    },
  },

  // Users
  USERS: {
    GET_ALL: {
      method: "GET" as const,
      path: "/api/users",
      requiresAuth: true,
      requiredRole: "ADMIN" as const,
    },
    GET_BY_ID: {
      method: "GET" as const,
      path: "/api/users/[id]",
      requiresAuth: true,
    },
    UPDATE_PROFILE: {
      method: "PATCH" as const,
      path: "/api/users",
      requiresAuth: true,
    },
    UPDATE_USER: {
      method: "PUT" as const,
      path: "/api/users/[id]",
      requiresAuth: true,
      requiredRole: "ADMIN" as const,
    },
    DELETE_USER: {
      method: "DELETE" as const,
      path: "/api/users/[id]",
      requiresAuth: true,
      requiredRole: "ADMIN" as const,
    },
  },

  // Utility
  UTILITY: {
    HEALTH: {
      method: "GET" as const,
      path: "/api/health",
      requiresAuth: false,
    },
    DEBUG: {
      method: "GET" as const,
      path: "/api/debug",
      requiresAuth: false,
    },
  },
} as const;