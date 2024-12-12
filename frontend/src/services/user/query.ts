import {
  IBaseUser,
  IUser,
  Paginated,
  TSearchParams,
} from "@/entities/interface";
import { queryKeysFactory } from "@/lib/query-client";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { fetchUser, fetchUsers, getUserCount } from "./api";

export const userKeys = queryKeysFactory("LEMA_USERS");
export const userCountKeys = queryKeysFactory("LEMA_USERS_COUNT");

export const useUsersQuery = (
  query: TSearchParams,
  options?: Partial<UseQueryOptions<Paginated<IUser>>>
) => {
  const { data, ...rest } = useQuery({
    queryKey: userKeys.list(query?.page),
    queryFn: () => fetchUsers(query),
    ...options,
    staleTime: 0,
  });

  return { ...rest, data: data?.data, meta: data?.meta ?? [] };
};

export const useUserQuery = (
  userId: string,
  options?: UseQueryOptions<IBaseUser>
) => {
  return useQuery({
    queryKey: userKeys.detail(userId),
    queryFn: () => fetchUser({ userId }),
    ...options,
    staleTime: 5 * 60 * 1000,
  });
};

export const useUserCountQuery = (options?: UseQueryOptions<any>) => {
  return useQuery({
    queryKey: userCountKeys.details(),
    queryFn: getUserCount,
    ...options,
    staleTime: 0,
  });
};
