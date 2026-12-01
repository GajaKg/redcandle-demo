import { HttpErrorResponse } from '@angular/common/http';

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return 'Unable to connect to the server.';
    }

    return error.error?.description
      ?? error.error?.title
      ?? 'Something went wrong.';
  }

  return 'An unexpected error occurred.';
}