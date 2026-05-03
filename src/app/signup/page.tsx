import AuthForm from '@/components/AuthForm';

export const metadata = {
  title: 'Sign Up',
};

export default function SignUpPage() {
  return <AuthForm mode="signup" />;
}
