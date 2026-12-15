import { isClerkAPIResponseError } from '@clerk/expo';

export const GENERIC_AUTH_ERROR = 'Something went wrong. Please try again.';

/** Turns an error from Clerk into text that can be shown to the user. */
export function getAuthErrorMessage(error: unknown) {
  if (isClerkAPIResponseError(error)) {
    const [firstError] = error.errors;
    return firstError?.longMessage || firstError?.message || GENERIC_AUTH_ERROR;
  }
  return GENERIC_AUTH_ERROR;
}
