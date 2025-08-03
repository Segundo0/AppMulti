import { AuthLayout } from '@/components/auth/auth-layout';
import { RegisterForm } from '@/components/auth/register-form';

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Create an Account"
      description="Get started with Accountable by creating your secure account."
    >
      <RegisterForm />
    </AuthLayout>
  );
}
