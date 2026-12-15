import Constants from 'expo-constants';
import PostHog from 'posthog-react-native';

// Read the project token optionally from app.config.js extras and never construct PostHog
// with a placeholder token when POSTHOG_PROJECT_TOKEN is unset.
const rawProjectToken = Constants.expoConfig?.extra?.posthogProjectToken as string | undefined;
const token = rawProjectToken?.trim() || undefined;
const rawHost = Constants.expoConfig?.extra?.posthogHost as string | undefined;
const host = rawHost?.trim() || 'https://us.i.posthog.com';

const isServer = typeof window === 'undefined';

if (!token && __DEV__) {
  console.error(
    'POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once POSTHOG_PROJECT_TOKEN is configured',
  );
}

/**
 * PostHog client for the app. It is null when POSTHOG_PROJECT_TOKEN is unset.
 * Import it from here, or read it through `usePostHog()` inside the provider.
 *
 * @see https://posthog.com/docs/libraries/react-native
 */
export const posthog: PostHog | null = token
  ? new PostHog(token, {
      host,
      // On web, Expo also renders pages on the server. Events from there are not real users,
      // and PostHog rejects them because they have no user-agent header.
      disabled: isServer,
      captureAppLifecycleEvents: true,
      // SDK-native log capture. Only lines emitted through `posthog.logger` are exported;
      // console output and the app's existing logging are not routed here.
      logs: {
        serviceName: 'wangsit-learn-language',
        serviceVersion: Constants.expoConfig?.version,
        environment: __DEV__ ? 'development' : 'production',
      },
      // Global exception autocapture: the one place uncaught errors and unhandled promise
      // rejections are wired to PostHog. No per-component or per-route capture calls.
      errorTracking: {
        autocapture: {
          uncaughtExceptions: true,
          unhandledRejections: true,
          console: ['error', 'warn'],
        },
      },
    })
  : null;

if (posthog && __DEV__ && !isServer) {
  posthog.debug(true);
}
