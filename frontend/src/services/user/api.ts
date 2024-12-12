import { IBaseUser, IUser, TSearchParams } from "@/entities/interface";
import { request } from "@/lib/request";
import * as z from "zod";

export const fetchUsers = async (
  searchParams: TSearchParams
): Promise<IUser[]> => {
  const response = await request.get<IUser[]>(
    `/users?page=${searchParams?.page}&limit=${searchParams?.limit}`
  );

  return response.data;
};

export const FetchUserPayloadSchema = z.object({
  userId: z.string(),
});

export type TFetchUserPayload = z.infer<typeof FetchUserPayloadSchema>;

export const fetchUser = async (
  payload: TFetchUserPayload
): Promise<IBaseUser> => {
  const response = await request.get<IBaseUser>(`/users/${payload?.userId}`);

  return response.data;
};

export const getUserCount = async (): Promise<any> => {
  const response = await request.get<any>(`/users/count`);
  return response.data;
};
