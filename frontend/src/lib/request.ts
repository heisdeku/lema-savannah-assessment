import { ErrorRes } from "@/entities/interface";
import { toast } from "sonner";
import { API_BASE_URL } from "./env";

export type RequestSuccessResult<T> = {
  status: true;
  message?: string;
  data: T;
  path: string;
  statusCode: number;
};

export type RequestErrorResult<T> = {
  status: false;
  statusCode: number;
  path: string;
  message: string;
  timestamp?: string;
  data: T;
  stack: string;
};

export type ApiResponse<T> = RequestSuccessResult<T> | RequestErrorResult<T>;

const formatUrl = (url: string) => {
  return url.includes("http") ? url : `${API_BASE_URL}${url}`;
};

const generateHeaders = async (headers: any) => {
  const options = {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...headers,
  };

  return options;
};

const fetchReq = async <T>(
  method: "GET" | "POST" | "PATCH" | "DELETE" | "PUT",
  path: string,
  body: Record<string, any> | null,
  headers?: any
): Promise<ApiResponse<T>> => {
  try {
    const headerOptions = await generateHeaders(headers);
    const response = await fetch(formatUrl(path), {
      method,
      body: body ? JSON.stringify(body) : undefined,
      headers: headerOptions,
    });

    const statusCode = response.status;
    const responseData = await response.json();

    if (!response.ok && response.status === 401) {
      throw new Error(responseData.message || "Unknown error");
    }

    if (!response.ok && response.status !== 401) {
      const errorResponse = responseData as ErrorRes;
      if (errorResponse?.errors) {
        const errors = Object.values(errorResponse.errors).flat();
        if (Object.values(errors).length === 0) {
          toast.error(errorResponse?.message);
        }
        if (Object.values(errors).length > 0) {
          Object.values(errors).forEach((error) => {
            toast.error(error ?? "Something went wrong");
          });
        }
      }
      if (errorResponse?.details) {
        toast.error(errorResponse?.details);
      }
      return {
        status: false,
        data: errorResponse,
        path,
        statusCode,
        message: responseData.message ?? errorResponse?.details,
      } as RequestErrorResult<T>;
    }

    return {
      status: true,
      data: responseData,
      path,
      statusCode,
      message: responseData.message,
    } as RequestSuccessResult<T>;
  } catch (error: any) {
    return {
      status: false,
      message: error.message || "Failed to fetch data",
      statusCode: error.statusCode || 500,
      path,
      timestamp: new Date().toISOString(),
      data: error.data || {},
      stack: error.stack || "",
    } as RequestErrorResult<any>;
  }
};

export const request = {
  get: async <T>(path: string, headers?: any) => {
    return fetchReq<T>("GET", path, null, headers);
  },
  post: async <T>(path: string, body: any, headers?: any) => {
    return fetchReq<T>("POST", path, body, headers);
  },
  put: async <T>(path: string, body: any, headers?: any) => {
    return fetchReq<T>("PUT", path, body, headers);
  },
  patch: async <T>(path: string, body?: any, headers?: any) => {
    return fetchReq<T>("PATCH", path, body, headers);
  },
  delete: async <T>(path: string, body: any, headers?: any) => {
    return fetchReq<T>("DELETE", path, body, headers);
  },
};
