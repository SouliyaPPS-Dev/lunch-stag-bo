import { createFileRoute, Navigate } from '@tanstack/react-router';
import { authService } from '../features/auth';

export const Route = createFileRoute('/')({
  component: HomeComponent,
});

function HomeComponent() {
  const isAuthenticated = authService.isAuthenticated();

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" />;
  }

  return <Navigate to="/login" />;
}
