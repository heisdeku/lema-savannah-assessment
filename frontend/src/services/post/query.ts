import { IPost } from "@/entities/interface";
import { queryKeysFactory } from "@/lib/query-client";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { fetchUserPosts } from "./api";

export const postKeys = queryKeysFactory("LEMA_USER_POSTS");

export const usePostsQuery = (
  userId: string,
  options?: UseQueryOptions<IPost[]>
) => {
  const { data, ...rest } = useQuery({
    queryKey: postKeys.list(userId),
    queryFn: () => fetchUserPosts({ userId }),
    ...options,
    staleTime: 0,
  });

  return { ...rest, data: data ?? [] };
};
