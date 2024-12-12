import { IBaseUser, IUser, TSearchParams } from "@/entities/interface";
import { queryKeysFactory } from "@/lib/query-client";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { fetchUser, fetchUsers, getUserCount } from "./api";

export const userKeys = queryKeysFactory("LEMA_USERS");
export const userCountKeys = queryKeysFactory("LEMA_USERS_COUNT");

export const useUsersQuery = (
  query: TSearchParams,
  options?: Partial<UseQueryOptions<IUser[]>>
) => {
  const { data, ...rest } = useQuery({
    queryKey: userKeys.list(query?.page),
    queryFn: () => fetchUsers(query),
    ...options,
    staleTime: 0,
  });

  return { ...rest, data: data ?? [] };
};

export const useUserQuery = (
  userId: string,
  options?: UseQueryOptions<IBaseUser>
) => {
  const { data, ...rest } = useQuery({
    queryKey: userKeys.detail(userId),
    queryFn: () => fetchUser({ userId }),
    enabled: false,
    ...options,
    staleTime: 5 * 60 * 1000,
  });

  return { ...rest, data };
};

export const useUserCountQuery = (options?: UseQueryOptions<any>) => {
  return useQuery({
    queryKey: userCountKeys.details(),
    queryFn: getUserCount,
    ...options,
    staleTime: 0,
  });
};
