import { AI_TEACHER_USER_ID, CALL_TYPE } from '@/constants/stream';
import { getRequestUserId, getStreamServer } from '@/lib/stream-server';
import { fetchVisionAgent, getOwnCall } from '@/lib/vision-agent-server';

/** Sends the AI teacher to a lesson call of the signed in user. */
export async function POST(request: Request) {
  try {
    const userId = await getRequestUserId(request);
    if (!userId) {
      return Response.json({ error: 'Please sign in again.' }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    if (typeof body?.callId !== 'string' || !body.callId) {
      return Response.json({ error: 'The call id is missing.' }, { status: 400 });
    }

    const call = await getOwnCall(body.callId, userId);
    if (!call) {
      return Response.json({ error: 'This call was not found.' }, { status: 404 });
    }

    // In an audio room only admins and hosts may speak, and others can join only when it is live.
    const { stream } = getStreamServer();
    await stream.upsertUsers([{ id: AI_TEACHER_USER_ID, name: 'AI Teacher', role: 'admin' }]);
    await call.goLive();

    const response = await fetchVisionAgent(`/calls/${encodeURIComponent(body.callId)}/sessions`, {
      method: 'POST',
      body: JSON.stringify({ call_type: CALL_TYPE }),
    });
    if (!response.ok) {
      throw new Error(`The Vision Agent server answered with ${response.status}`);
    }

    // The teacher is still joining now. The app sees it arrive in the call.
    const session: { session_id: string } = await response.json();
    return Response.json({ sessionId: session.session_id });
  } catch (error) {
    console.error('Could not start the AI teacher', error);
    return Response.json({ error: 'Your teacher could not join.' }, { status: 502 });
  }
}
