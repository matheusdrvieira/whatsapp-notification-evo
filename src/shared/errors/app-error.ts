export type AppErrorOptions = {
  status: number;
  message: string;
  details?: unknown;
  cause?: unknown;
};

export class AppError extends Error {
  readonly status: number;
  readonly details?: unknown;

  constructor({ status, message, details, cause }: AppErrorOptions) {
    super(message, { cause });
    this.status = status;
    this.details = details;
  }
}

export const isAppError = (error: unknown): error is AppError =>
  error instanceof AppError;

export const toAppError = (
  error: unknown,
  fallback: Omit<AppErrorOptions, "cause">,
): AppError => {
  if (isAppError(error)) {
    return error;
  }

  return new AppError({
    ...fallback,
    cause: error,
    details:
      fallback.details ??
      (error instanceof Error ? error.message : error),
  });
};

export const buildErrorResponse = (error: AppError) => ({
  error: {
    message: error.message,
    ...(error.details !== undefined ? { details: error.details } : {}),
  },
});
