import {
  ERROR_STATUS,
  type ErrorCode,
  type ErrorResponse,
  type ErrorStatus,
} from "@/shared/contracts/result";

export class AppError extends Error {
  public readonly status: ErrorStatus;

  constructor(
    public readonly code: ErrorCode,
    message: string,
    public readonly fieldErrors?: Record<string, string>,
  ) {
    super(message);

    this.name = "AppError";
    this.status = ERROR_STATUS[code];
  }

  toResponse(): ErrorResponse {
    return {
      code: this.code,
      status: this.status,
      message: this.message,
      fieldErrors: this.fieldErrors,
    };
  }
}
