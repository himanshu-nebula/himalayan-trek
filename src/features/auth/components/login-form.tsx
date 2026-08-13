'use client';

import NextLink from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Form, Input } from '@/components/ui/form';
import { paths } from '@/config/paths';
import { useAuth, loginInputSchema, type LoginInput } from '@/lib/auth';

type LoginFormProps = {
  onSuccess: () => void;
};

export const LoginForm = ({ onSuccess }: LoginFormProps) => {
  const { signIn } = useAuth();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const searchParams = useSearchParams();
  const redirectTo = searchParams?.get('redirectTo');

  const handleSubmit = async (values: LoginInput) => {
    setLoading(true);
    setError(null);
    try {
      const { error } = await signIn(values.email, values.password);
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
        schema={loginInputSchema}
      >
        {(methods) => {
          const { register, formState } = methods;
          return (
          <>
            <Input
              type="email"
              label="Email Address"
              error={formState.errors['email'] as any}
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
                Log in
              </Button>
            </div>
          </>
          );
        }}
      </Form>
      <div className="mt-2 flex items-center justify-end">
        <div className="text-sm">
          <NextLink
            href={paths.auth.register.getHref(redirectTo)}
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            Register
          </NextLink>
        </div>
      </div>
    </div>
  );
};
