import { Response } from "express";

const errorMappings: Array<{
  condition: (message: string) => boolean;
  status: number;
  response: ErrorResponse;
}> = [
  {
    condition: (msg) => msg.includes("database") || msg.includes("connection"),
    status: 503,
    response: {
      message: "Service temporarily unavailable",
      error: "DATABASE_ERROR",
    },
  },
  {
    condition: (msg) =>
      msg.includes("permission") || msg.includes("unauthorized"),
    status: 403,
    response: {
      message: "Access forbidden",
      error: "PERMISSION_DENIED",
    },
  },
  {
    condition: (msg) => msg.includes("not found"),
    status: 404,
    response: {
      message: "Resource not found",
      error: "NOT_FOUND",
    },
  },
  {
    condition: (msg) => msg.includes("validation") || msg.includes("invalid"),
    status: 400,
    response: {
      message: "Invalid request parameters",
      error: "VALIDATION_ERROR",
    },
  },
];

interface ErrorResponse {
  message: string;
  error: string;
}

interface ErrorHandlingOptions {
  logError?: boolean;
  defaultMessage?: string;
  defaultErrorCode?: string;
}

export function handleHttpError(
  error: unknown,
  res: Response,
  options: ErrorHandlingOptions = {}
) {
  const {
    logError = true,
    defaultMessage = "Internal server error",
    defaultErrorCode = "INTERNAL_SERVER_ERROR",
  } = options;

  if (logError) {
    console.error("Error occurred:", error);
  }

  if (error instanceof Error) {
    const lowercaseMessage = error.message.toLowerCase();

    const matchedMapping = errorMappings.find((mapping) =>
      mapping.condition(lowercaseMessage)
    );

    //@ts-ignore
    res.status(matchedMapping?.status || 500).json({
      message: matchedMapping?.response.message || defaultMessage,
      error: matchedMapping?.response.error || defaultErrorCode,
      details: error.message,
    });
    return;
  }

  //@ts-ignore
  res.status(500).json({
    message: defaultMessage,
    error: defaultErrorCode,
    details: String(error),
  });
  return;
}
