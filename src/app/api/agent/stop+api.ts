import { getRequestUserId } from '@/lib/stream-server';
import { fetchVisionAgent, getOwnCall } from '@/lib/vision-agent-server';

/** Takes the AI teacher out of a lesson call of the signed in user. */
export async function POST(request: Request) {
  try {
    const userId = await getRequestUserId(request);
    if (!userId) {
      return Response.json({ error: 'Please sign in again.' }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    if (
      typeof body?.callId !== 'string' ||
      !body.callId ||
      typeof body.sessionId !== 'string' ||
      !body.sessionId
    ) {
      return Response.json({ error: 'The call or session id is missing.' }, { status: 400 });
    }

    if (!(await getOwnCall(body.callId, userId))) {
      return Response.json({ error: 'This call was not found.' }, { status: 404 });
    }

    const response = await fetchVisionAgent(
      `/calls/${encodeURIComponent(body.callId)}/sessions/${encodeURIComponent(body.sessionId)}`,
      { method: 'DELETE' },
    );
    // 404 means the teacher already left, which happens by itself when the call ends.
    if (!response.ok && response.status !== 404) {
      throw new Error(`The Vision Agent server answered with ${response.status}`);
    }

    return Response.json({ stopped: true });
  } catch (error) {
    console.error('Could not stop the AI teacher', error);
    return Response.json({ error: 'Could not stop the teacher.' }, { status: 502 });
  }
}
