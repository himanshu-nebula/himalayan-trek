import { UserResponse } from '@/types/api/auth';

import {
  canViewUsers,
} from '../authorization';

describe('User Authorization', () => {
  const adminUser: UserResponse = {
    id: 1,
    email: 'admin@example.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'ADMIN',
    bio: null,
  };

  const regularUser: UserResponse = {
    id: 2,
    email: 'user@example.com',
    firstName: 'Regular',
    lastName: 'User',
    role: 'USER',
    bio: null,
  };

  test('should allow admin to view users', () => {
    expect(canViewUsers(adminUser)).toBe(true);
    expect(canViewUsers(regularUser)).toBe(false);
    expect(canViewUsers(null)).toBe(false);
    expect(canViewUsers(undefined)).toBe(false);
  });
});
