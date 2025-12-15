import { createFileRoute, Navigate } from '@tanstack/react-router';
import { LoginForm } from '../../../features/auth';
import { authService } from '../../../features/auth';

export const Route = createFileRoute('/(public)/login/')({
  component: LoginPage,
});

function LoginPage() {
  const isAuthenticated = authService.isAuthenticated();

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" />;
  }

  return <LoginForm />;
}
