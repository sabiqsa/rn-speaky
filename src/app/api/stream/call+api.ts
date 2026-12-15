import { CALL_TYPE } from '@/constants/stream';
import { languages } from '@/data/languages';
import { lessons } from '@/data/lessons';
import { getLessonUnit } from '@/lib/learning';
import { getRequestUserId, getStreamServer } from '@/lib/stream-server';

/** Creates the Stream call for one lesson, owned by the signed in user. */
export async function POST(request: Request) {
  try {
    const userId = await getRequestUserId(request);
    if (!userId) {
      return Response.json({ error: 'Please sign in again.' }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const lesson = lessons.find(({ id }) => id === body?.lessonId);
    const unit = getLessonUnit(lesson);
    const language = languages.find(({ code }) => code === body?.languageCode);

    if (!lesson || !language || unit?.languageCode !== language.code) {
      return Response.json({ error: 'This lesson was not found.' }, { status: 400 });
    }

    const { apiKey, stream } = getStreamServer();

    // The owner has to exist in Stream first. The name and photo are only for display.
    await stream.upsertUsers([
      {
        id: userId,
        name: typeof body.userName === 'string' ? body.userName : undefined,
        image: typeof body.userImage === 'string' ? body.userImage : undefined,
      },
    ]);

    // Every start gets its own call, because a call that has ended cannot be joined again.
    const callId = crypto.randomUUID();
    await stream.video.call(CALL_TYPE, callId).create({
      data: {
        created_by_id: userId,
        // The AI teacher reads this when it joins. See vision-agent/agent.py.
        custom: {
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          languageCode: language.code,
          languageName: language.englishName,
          goal: lesson.goal,
          vocabulary: lesson.vocabulary.map(({ term, translation }) => ({ term, translation })),
          phrases: lesson.phrases.map(({ text, translation }) => ({ text, translation })),
          teacherPrompt: lesson.aiTeacher.prompt,
          openingLine: lesson.aiTeacher.openingLine,
        },
      },
    });

    return Response.json({ apiKey, callType: CALL_TYPE, callId });
  } catch (error) {
    console.error('Could not create the Stream call', error);
    return Response.json({ error: 'Could not start the lesson.' }, { status: 500 });
  }
}
