import { IPost } from "@/entities/interface";
import { buildOptions } from "@/lib/query-client";
import { ApiResponse } from "@/lib/request";
import {
  useMutation,
  UseMutationOptions,
  useQueryClient,
} from "@tanstack/react-query";
import { deleteUserPost } from "./api";
import { postKeys } from "./query";

export const useDeletePostMutaion = (
  userId: string,
  options?: UseMutationOptions<Partial<IPost>, ApiResponse<null>, IPost>
) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data) => deleteUserPost(data?.id),
    //@ts-ignore
    onMutate: async (post) => {
      await qc.cancelQueries({ queryKey: postKeys.list(userId) });
      const prevPosts = qc.getQueryData<IPost[]>(postKeys.list(userId)) ?? [];

      qc.setQueryData<IPost[]>(postKeys.list(userId), (prev) =>
        prev?.filter((prevPost) => post.id === prevPost.id)
      );

      return { prevPosts };
    },
    onError: (err, post, context) => {
      console.log(err, post);
      if (context?.prevPosts) {
        qc.setQueryData(postKeys.list(userId), context.prevPosts);
      }
    },
    onSuccess: () => {
      options?.onSuccess;
      qc.refetchQueries({ queryKey: postKeys.list(userId) });
    },
    ...buildOptions(qc, postKeys.list(userId), options),
  });
};
