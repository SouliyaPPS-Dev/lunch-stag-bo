import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient, ThemeProvider } from '../core';
import { DialogProvider } from '../shared/components';
import { SnackbarProvider } from '../shared/contexts';
import { RouterDevtools } from '../core/router';
import { authQueries } from '../features/auth/queries';
import type { RouterContext } from '../core/router/router.context';
import '../core/config/i18n.config';

function RootComponent() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <SnackbarProvider>
          <DialogProvider>
            <Outlet />
          </DialogProvider>
        </SnackbarProvider>
        <ReactQueryDevtools initialIsOpen={false} />
        <RouterDevtools />
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export const Route = createRootRouteWithContext<RouterContext>()({
  beforeLoad: async ({ context }) => {
    // Fetch user profile on app initialization
    // This runs once when the app loads and caches the result
    const user = await context.queryClient.ensureQueryData(
      authQueries.profile()
    );

    // Return updated auth context
    return {
      auth: {
        isAuthenticated: !!user,
        user,
      },
    };
  },
  component: RootComponent,
});
