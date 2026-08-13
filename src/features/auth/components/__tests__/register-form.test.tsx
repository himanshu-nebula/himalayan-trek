import { z } from 'zod';
import { createUser } from '@/testing/data-generators';
import { renderApp, screen, userEvent, waitFor } from '@/testing/test-utils';

import { RegisterForm } from '../register-form';

// Create a mock mutate function at module level
const mockMutate = vi.fn();

// Mock the entire auth module
vi.mock('@/lib/auth', () => ({
  useRegister: ({ onSuccess }: { onSuccess?: () => void }) => {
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
  registerInputSchema: z.object({
    email: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    password: z.string(),
  }),
}));

test('should register new user and call onSuccess cb which should navigate the user to the app', async () => {
  // Clear previous calls
  mockMutate.mockClear();

  const newUser = createUser({});
  const onSuccess = vi.fn();

  await renderApp(
    <RegisterForm onSuccess={onSuccess} />,
    { user: null },
  );

  await userEvent.type(screen.getByLabelText(/first name/i), newUser.firstName);
  await userEvent.type(screen.getByLabelText(/last name/i), newUser.lastName);
  await userEvent.type(screen.getByLabelText(/email address/i), newUser.email);
  await userEvent.type(screen.getByLabelText(/password/i), newUser.password);

  await userEvent.click(screen.getByRole('button', { name: /register/i }));

  // Check if onSuccess was called after form submission
  await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
});
