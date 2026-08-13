'use client';

import NextLink from 'next/link';
import { useSearchParams } from 'next/navigation';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Form, Input } from '@/components/ui/form';
import { paths } from '@/config/paths';
import { useAuth, registerInputSchema, type RegisterInput } from '@/lib/auth';

type RegisterFormProps = {
  onSuccess: () => void;
};

export const RegisterForm = ({
  onSuccess,
}: RegisterFormProps) => {
  const { signUp } = useAuth();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const searchParams = useSearchParams();
  const redirectTo = searchParams?.get('redirectTo');

  const handleSubmit = async (values: RegisterInput) => {
    setLoading(true);
    setError(null);
    try {
      const { error } = await signUp(values.email, values.password, {
        firstName: values.firstName,
        lastName: values.lastName,
      });
      if (error) {
        setError(error.message);
      } else {
        onSuccess();
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Form
        onSubmit={handleSubmit}
        schema={registerInputSchema}
        options={{
          shouldUnregister: true,
        }}
      >
        {(methods) => {
          const { register, formState } = methods;
          return (
          <>
            <Input
              type="text"
              label="First Name"
              error={formState.errors['firstName']}
              registration={register('firstName')}
            />
            <Input
              type="text"
              label="Last Name"
              error={formState.errors['lastName']}
              registration={register('lastName')}
            />
            <Input
              type="email"
              label="Email Address"
              error={formState.errors['email']}
              registration={register('email')}
            />
            <Input
              type="password"
              label="Password"
              error={formState.errors['password'] as any}
              registration={register('password')}
            />
            {error && (
              <div className="text-sm font-medium text-red-500 mt-2">
                {error}
              </div>
            )}
            <div className="mt-4">
              <Button
                isLoading={loading}
                type="submit"
                className="w-full"
              >
                Register
              </Button>
            </div>
          </>
          );
        }}
      </Form>
      <div className="mt-2 flex items-center justify-end">
        <div className="text-sm">
          <NextLink
            href={paths.auth.login.getHref(redirectTo)}
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            Log In
          </NextLink>
        </div>
      </div>
    </div>
  );
};
