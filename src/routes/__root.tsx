import { createRootRoute, Outlet } from '@tanstack/react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient, ThemeProvider } from '../core';
import { DialogProvider } from '../shared/components';
import { RouterDevtools } from '../core/router';
import '../core/config/i18n.config';

function RootComponent() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <DialogProvider>
          <Outlet />
        </DialogProvider>
        <ReactQueryDevtools initialIsOpen={false} />
        <RouterDevtools />
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
});
