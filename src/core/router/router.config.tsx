import { createRouter } from '@tanstack/react-router';
import { routeTree } from '../../routeTree.gen';
import { queryClient } from '../api';
import type { RouterContext } from './router.context';

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
  context: {
    auth: undefined!,
    queryClient,
  } as RouterContext,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
