import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

import { FormField } from '../../../shared/components/domain/FormField';
import { Button } from '../../../shared/components/primitives/Button';
import { Card } from '../../../shared/components/primitives/Card';
import { Input } from '../../../shared/components/primitives/Input';
import { forgotPassword } from '../api';
import { AuthLayout } from '../components/AuthLayout';
import { emailSchema, type EmailFormValues } from '../schemas';

export default function ForgotPassword() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<EmailFormValues>({ resolver: zodResolver(emailSchema) });

  async function onSubmit(values: EmailFormValues) {
    await forgotPassword(values.email);
    setSentTo(values.email);
  }

  return (
    <AuthLayout
      description="Enter your email and we will send reset instructions."
      title="Forgot password"
    >
      {sentTo ? (
        <Card>
          <p className="font-bold text-textPrimary">Check your email</p>
          <p className="mt-2 text-sm text-textSecondary">
            A reset link was sent to {sentTo}.
          </p>
          <Button className="mt-4" fullWidth variant="secondary">
            <Link to="/reset-password">Enter reset token</Link>
          </Button>
        </Card>
      ) : (
        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <FormField error={errors.email?.message} label="Email">
            <Input
              autoComplete="email"
              invalid={Boolean(errors.email)}
              type="email"
              {...register('email')}
            />
          </FormField>
          <Button disabled={isSubmitting} fullWidth type="submit">
            Send reset link
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
