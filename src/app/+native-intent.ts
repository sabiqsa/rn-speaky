/**
 * Social sign in returns to the app through the "sso-callback" link. Clerk handles that link,
 * so the router must stay on the current screen instead of looking for a matching route.
 */
export function redirectSystemPath({ path }: { path: string; initial: boolean }) {
  return path.includes('sso-callback') ? null : path;
}
