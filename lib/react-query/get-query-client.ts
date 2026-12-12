import { QueryClient } from "@tanstack/react-query";

const CACHE_TIME = 1000 * 60 * 60 * 24;

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 0,
        gcTime: CACHE_TIME,
        refetchOnWindowFocus: false,
      },
    },
  });
}

const browserQueryClients = new Map<string, QueryClient>();

export function getQueryClient(scope = "default") {
  if (typeof window === "undefined") {
    return makeQueryClient();
  }

  let queryClient = browserQueryClients.get(scope);

  if (!queryClient) {
    queryClient = makeQueryClient();
    browserQueryClients.set(scope, queryClient);
  }

  return queryClient;
}
