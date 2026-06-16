import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { FormField } from '../../../shared/components/domain/FormField';
import { Button } from '../../../shared/components/primitives/Button';
import { Input } from '../../../shared/components/primitives/Input';
import { useAuth } from '../authStore';
import { AuthLayout } from '../components/AuthLayout';
import { signInSchema, type SignInFormValues } from '../schemas';

type LocationState = {
  from?: { pathname?: string };
};

export default function SignIn() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: 'driver@tyreclub.co.zw', password: 'password' },
  });

  async function onSubmit(values: SignInFormValues) {
    setFormError(null);
    try {
      await login(values);
      const state = location.state as LocationState | null;
      navigate(state?.from?.pathname ?? '/home', { replace: true });
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'Unable to sign in',
      );
    }
  }

  return (
    <AuthLayout
      description="Welcome back. Sign in to view your vehicles, trips, and Tyre Club benefits."
      title="Sign in"
    >
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <FormField error={errors.email?.message} label="Email">
          <Input
            autoComplete="email"
            invalid={Boolean(errors.email)}
            type="email"
            {...register('email')}
          />
        </FormField>
        <FormField error={errors.password?.message} label="Password">
          <Input
            autoComplete="current-password"
            invalid={Boolean(errors.password)}
            type="password"
            {...register('password')}
          />
        </FormField>
        {formError ? (
          <p className="text-sm font-semibold text-danger-text">{formError}</p>
        ) : null}
        <Button fullWidth type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </Button>
        <div className="flex flex-wrap justify-between gap-3 text-[13px] font-semibold">
          <Link className="text-textSecondary" to="/forgot-password">
            Forgot password?
          </Link>
          <Link className="text-textPrimary" to="/sign-up">
            Create account
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
