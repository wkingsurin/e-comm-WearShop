"use client";

import { getQueryClient } from "@/lib/react-query/get-query-client";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import { Query } from "@tanstack/react-query";
import { ReactNode, useMemo } from "react";
import { useSession } from "next-auth/react";

const PERSISTED_QUERY_KEYS = ["cart", "favorites", "favoritesMap"];

function shouldDehydrateQuery(query: Query) {
  return (
    query.state.status === "success" &&
    PERSISTED_QUERY_KEYS.includes(query.queryKey[0] as string)
  );
}

function ScopedQueryProvider({
  children,
  scope,
}: {
  children: React.ReactNode;
  scope: string;
}) {
  const queryClient = getQueryClient(scope);

  const persister = useMemo(
    () =>
      createSyncStoragePersister({
        storage: typeof window !== "undefined" ? window.localStorage : null,
        key: `wearshop-cache-${scope}`,
        throttleTime: 1000,
      }),
    [scope],
  );

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: 1000 * 60 * 60 * 24,
        buster: "wearshop-cache-v1",
        dehydrateOptions: {
          shouldDehydrateQuery,
        },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}

export default function QueryProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();

  const userId = session?.user.id;

  const scope =
    status === "loading" ? "loading" : userId ? `user-${userId}` : "guest";

  return (
    <ScopedQueryProvider key={scope} scope={scope}>
      {children}
    </ScopedQueryProvider>
  );
}
