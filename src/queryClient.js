import { QueryClient } from '@tanstack/react-query'

// Shared TanStack Query client. Queries re-fetch when the tab regains focus; polling is set per hook.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: true,
    },
  },
})
