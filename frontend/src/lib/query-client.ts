export { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  QueryClient,
  QueryKey,
  UseMutationOptions,
} from "@tanstack/react-query";

export const qc = new QueryClient({
  defaultOptions: {
    queries: {
      // With SSR, we usually want to set some default staleTime
      // above 0 to avoid refetching immediately on the client
      staleTime: 5 * 60 * 1000,
      // gcTime needs to be _higher_ than maxAge in any persisted clients
      // see https://tanstack.com/query/v5/docs/react/plugins/persistQueryClient
      gcTime: 1000 * 60 * 60, // 1 hour
      refetchOnMount: false,
    },
  },
});

export const buildOptions = <
  TData,
  TError,
  TVariables,
  TContext,
  TKey extends QueryKey
>(
  queryClient: QueryClient,
  queryKey?: TKey,
  options?: UseMutationOptions<TData, TError, TVariables, TContext>
): UseMutationOptions<TData, TError, TVariables, TContext> => {
  return {
    ...options,
    onSuccess: async (...args) => {
      if (options?.onSuccess) {
        return options.onSuccess(...args);
      }

      if (queryKey !== undefined) {
        for (const key of queryKey) {
          await queryClient.invalidateQueries({ queryKey: key as QueryKey });
        }
      }
    },
  };
};

export type TQueryKey<TKey, TListQuery = unknown, TDetailQuery = string> = {
  all: [TKey];
  lists: () => [...TQueryKey<TKey>["all"], "list"];
  list: (
    query?: TListQuery
  ) => [
    ...ReturnType<TQueryKey<TKey>["lists"]>,
    { query: TListQuery | undefined }
  ];
  details: () => [...TQueryKey<TKey>["all"], "detail"];
  detail: (
    id: TDetailQuery
  ) => [...ReturnType<TQueryKey<TKey>["details"]>, TDetailQuery];
};

export const queryKeysFactory = <TKey extends string>(
  key: TKey
): TQueryKey<TKey> => ({
  all: [key],
  lists: () => [key, "list"],
  list: (query) => [key, "list", { query }],
  details: () => [key, "detail"],
  detail: (id) => [key, "detail", id],
});
