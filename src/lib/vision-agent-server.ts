import { CALL_TYPE } from '@/constants/stream';
import { getStreamServer } from '@/lib/stream-server';

// Import this file only from API routes, never from the app.

const REQUEST_TIMEOUT_MS = 20_000;

/** Sends a request to the Python service in vision-agent/. */
export function fetchVisionAgent(path: string, init: RequestInit) {
  const baseUrl = process.env.VISION_AGENT_URL ?? 'http://127.0.0.1:8000';

  return fetch(`${baseUrl}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

/** The lesson call, or null when it belongs to another user. */
export async function getOwnCall(callId: string, userId: string) {
  const { stream } = getStreamServer();
  const call = stream.video.call(CALL_TYPE, callId);
  const { call: details } = await call.get();

  return details.created_by.id === userId ? call : null;
}
