import { verifyToken } from '@clerk/backend';
import { StreamClient } from '@stream-io/node-sdk';

// Holds the Stream secret. Import this file only from API routes, never from the app.

export function getStreamServer() {
  const apiKey = process.env.STREAM_API_KEY;
  const secret = process.env.STREAM_API_SECRET;

  if (!apiKey || !secret) {
    throw new Error('Add STREAM_API_KEY and STREAM_API_SECRET to the .env file');
  }
  return { apiKey, stream: new StreamClient(apiKey, secret) };
}

/** The id of the Clerk user who sent the request, or null when the session is not valid. */
export async function getRequestUserId(request: Request) {
  const jwtKey = process.env.CLERK_JWT_KEY;

  if (!jwtKey) {
    throw new Error('Add CLERK_JWT_KEY to the .env file');
  }

  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return null;
  }

  try {
    const { sub } = await verifyToken(token, { jwtKey });
    return sub;
  } catch {
    return null;
  }
}
