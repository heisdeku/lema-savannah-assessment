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
  options?: UseMutationOptions<Partial<IPost>, ApiResponse<null>, IPost>
) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data) => deleteUserPost(data?.id),
    onSuccess: () => {
      options?.onSuccess;
      qc.refetchQueries({ queryKey: postKeys.list() });
    },
    ...buildOptions(qc, postKeys.list(), options),
  });
};
