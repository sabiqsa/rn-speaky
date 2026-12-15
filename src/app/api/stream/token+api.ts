import { getRequestUserId, getStreamServer } from '@/lib/stream-server';

const TOKEN_LIFETIME_SECONDS = 60 * 60;

/** Creates a Stream token for the signed in user. The app asks for a new one when it expires. */
export async function POST(request: Request) {
  try {
    const userId = await getRequestUserId(request);
    if (!userId) {
      return Response.json({ error: 'Please sign in again.' }, { status: 401 });
    }

    const { stream } = getStreamServer();
    const token = stream.generateUserToken({
      user_id: userId,
      validity_in_seconds: TOKEN_LIFETIME_SECONDS,
    });

    return Response.json({ token });
  } catch (error) {
    console.error('Could not create a Stream token', error);
    return Response.json({ error: 'Could not connect to the lesson.' }, { status: 500 });
  }
}
