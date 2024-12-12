import { SVGProps } from "react";
import * as z from "zod";

export const searchParamsSchema = z.object({
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(10),
});

export type TSearchParams = z.infer<typeof searchParamsSchema>;

export type IAddress = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  user_id: string;
  state: string;
};

export interface IBaseUser {
  id: string;
  name: string;
  email: string;
  address: IAddress;
  phone: string;
}

export type IUser = IBaseUser & IAddress;

export type IPost = {
  id: string;
  userId: string;
  title: string;
  body: string;
};

export interface IconProps extends SVGProps<SVGSVGElement> {
  width?: number | string;
  height?: number | string;
  fill?: string;
  stroke?: string;
}

export interface Res {
  success: boolean;
  code: number;
  details?: string;
}

export interface ErrorRes {
  errors?: Record<string, string[]>;
  message?: string;
  details?: string;
}

export type PaginationQueryParams = {
  limit?: string;
};

export type Paginated<T> = {
  data: T[];
  links: Record<string, string>;
  meta: {
    path: string;
    per_page: string;
  };
};
