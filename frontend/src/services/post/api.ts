import { IPost } from "@/entities/interface";
import { request } from "@/lib/request";
import * as z from "zod";

export const FetchUserPostsPayloadSchema = z.object({
  userId: z.string(),
});

export type TFetchUserPostsPayload = z.infer<
  typeof FetchUserPostsPayloadSchema
>;

export const fetchUserPosts = async (
  payload: TFetchUserPostsPayload
): Promise<IPost[]> => {
  const response = await request.get<IPost[]>(
    `/posts?userId=${payload?.userId}`
  );

  return response.data;
};

export const deleteUserPost = async (postId: string): Promise<any> => {
  const response = await request.delete<any>(`/posts?postId=${postId}`, {});
  return response?.data;
};
