import { z } from 'zod';
import {
  renderApp,
  screen,
  userEvent,
  waitFor,
} from '@/testing/test-utils';
import { createUser } from '@/testing/data-generators';

import { LoginForm } from '../login-form';

// Create a mock mutate function at module level
const mockMutate = vi.fn();

// Mock the entire auth module
vi.mock('@/lib/auth', () => ({
  useLogin: ({ onSuccess }: { onSuccess?: () => void }) => {
    // Store onSuccess and set up mutate to call it
    mockMutate.mockImplementation((values) => {
      if (onSuccess) {
        onSuccess();
      }
    });

    return {
      mutate: mockMutate,
      isPending: false,
      error: null,
    };
  },
  loginInputSchema: z.object({
    email: z.string(),
    password: z.string(),
  }),
}));

test('should login new user and call onSuccess cb which should navigate the user to the app', async () => {
  // Clear previous calls
  mockMutate.mockClear();

  const newUser = createUser();
  const onSuccess = vi.fn();

  await renderApp(<LoginForm onSuccess={onSuccess} />, { user: null });

  await userEvent.type(screen.getByLabelText(/email address/i), newUser.email);
  await userEvent.type(screen.getByLabelText(/password/i), newUser.password);

  await userEvent.click(screen.getByRole('button', { name: /log in/i }));

  // Check if onSuccess was called after form submission
  await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
});
