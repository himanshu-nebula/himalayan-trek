import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

import { createClient } from '@/utils/supabase/client';
import { useUser } from '@/lib/auth';
import { MutationConfig } from '@/lib/react-query';

export const updateProfileInputSchema = z.object({
  email: z.string().min(1, 'Required').email('Invalid email'),
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  bio: z.string(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileInputSchema>;

export const updateProfile = async ({ data }: { data: UpdateProfileInput }) => {
  const supabase = createClient();
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError) throw userError;

  const { data: updatedData, error } = await supabase.auth.updateUser({
    email: data.email,
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      bio: data.bio,
    },
  });

  if (error) {
    throw error;
  }

  // Update public users table if exists
  const { error: dbError } = await supabase
    .from('users')
    .update({
      email: data.email,
      first_name: data.firstName,
      last_name: data.lastName,
      bio: data.bio,
    })
    .eq('id', userData.user.id);
  
  if (dbError) {
     console.error('Error updating users table:', dbError);
  }

  return { data: updatedData };
};

type UseUpdateProfileOptions = {
  mutationConfig?: MutationConfig<typeof updateProfile>;
};

export const useUpdateProfile = ({
  mutationConfig,
}: UseUpdateProfileOptions = {}) => {
  const { refetch: refetchUser } = useUser();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      refetchUser();
      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: updateProfile,
  });
};