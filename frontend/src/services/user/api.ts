import {
  IBaseUser,
  IUser,
  Paginated,
  TSearchParams,
} from "@/entities/interface";
import { request } from "@/lib/request";
import * as z from "zod";

export const fetchUsers = async (
  searchParams: TSearchParams
): Promise<Paginated<IUser>> => {
  const response = await request.get<Paginated<IUser>>(
    `/users?page=${searchParams?.page}&limit=${searchParams?.limit}`
  );
  console.log(response.data);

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
