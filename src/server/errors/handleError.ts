import { AppError } from "./AppError";
import { ERROR_STATUS, type ErrorResponse } from "@/shared/contracts/result";

export function handleError(error: unknown): ErrorResponse {
  if (error instanceof AppError) {
    return error.toResponse();
  }

  console.error("Unexpected server error", {
    name: error instanceof Error ? error.name : "UnknownError",
  });

  return {
    code: "INTERNAL_ERROR",
    status: ERROR_STATUS.INTERNAL_ERROR,
    message: "Something went wrong. Please try again.",
  };
}
