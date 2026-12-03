export const ERROR_STATUS = {
  VALIDATION_ERROR: 400,
  BAD_REQUEST: 400,

  UNAUTHENTICATED: 401,

  FORBIDDEN: 403,

  NOT_FOUND: 404,

  CONFLICT: 409,
  ALREADY_EXISTS: 409,
  RECORD_IN_USE: 409,
  SEAT_UNAVAILABLE: 409,
  SHOWTIME_CONFLICT: 409,
  BOOKING_EXPIRED: 409,
  PRICE_CHANGED: 409,
  INVALID_BOOKING_STATE: 409,
  SHOWTIME_UNAVAILABLE: 409,

  RATE_LIMITED: 429,

  INTERNAL_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

export type ErrorCode = keyof typeof ERROR_STATUS;

export type ErrorStatus =
  (typeof ERROR_STATUS)[ErrorCode];

export interface ErrorResponse {
  code: ErrorCode;
  status: ErrorStatus;
  message: string;
  fieldErrors?: Record<string, string>;
}

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: ErrorResponse };