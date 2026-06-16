import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

import { FormField } from '../../../shared/components/domain/FormField';
import { Button } from '../../../shared/components/primitives/Button';
import { Input } from '../../../shared/components/primitives/Input';
import { useAuth } from '../authStore';
import { AuthLayout } from '../components/AuthLayout';
import { signUpSchema, type SignUpFormValues } from '../schemas';

export default function SignUp() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { email: '', name: '', password: '' },
  });

  async function onSubmit(values: SignUpFormValues) {
    await registerUser(values);
    navigate('/notifications/permission', { replace: true });
  }

  return (
    <AuthLayout
      description="Create your member profile and start with your first vehicle."
      title="Create account"
    >
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <FormField error={errors.name?.message} label="Full name">
          <Input
            autoComplete="name"
            invalid={Boolean(errors.name)}
            {...register('name')}
          />
        </FormField>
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
            autoComplete="new-password"
            invalid={Boolean(errors.password)}
            type="password"
            {...register('password')}
          />
        </FormField>
        <Button disabled={isSubmitting} fullWidth type="submit">
          {isSubmitting ? 'Creating...' : 'Create account'}
        </Button>
        <Link
          className="text-center text-sm font-semibold text-textSecondary"
          to="/sign-in"
        >
          Already have an account?
        </Link>
      </form>
    </AuthLayout>
  );
}
