import { useAuth, useUser } from '@clerk/expo';
import { CallingState, hasAudio, type Call } from '@stream-io/video-react-native-sdk';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';

import { AI_TEACHER_USER_ID } from '@/constants/stream';
import { getStreamClient } from '@/lib/stream';
import type { AgentStatus, CallStatus, Captions } from '@/types/call';
import type { LanguageCode } from '@/types/learning';

type CreatedCall = { apiKey: string; callType: string; callId: string };

// The teacher needs a few seconds to join. After this we tell the user that something is wrong.
const AGENT_JOIN_TIMEOUT_MS = 30_000;

const NO_CAPTIONS: Captions = { teacher: null, student: null };

const GENERIC_CALL_ERROR = 'Tidak dapat terhubung. Periksa koneksi internetmu, lalu coba lagi.';
const CONNECTION_LOST_ERROR = 'Koneksi terputus. Coba lagi atau gunakan jaringan lain.';
const MIC_ERROR =
  'Mikrofonmu tidak aktif. Izinkan akses mikrofon di Pengaturan, lalu tahan tombolnya lagi.';

/** Sends a request to our own API routes, as the signed in user. */
async function postToApi<T>(path: string, sessionToken: string | null, body?: object): Promise<T> {
  const response = await fetch(path, {
    method: 'POST',
    headers: { Authorization: `Bearer ${sessionToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });
  if (!response.ok) {
    throw new Error(`${path} answered with ${response.status}`);
  }
  return response.json();
}

/** Ends the call for everyone, and always leaves it on this device. */
async function closeCall(call: Call) {
  try {
    await call.endCall();
  } catch (error) {
    console.warn('Could not end the call for everyone', error);
  }
  try {
    // Stream may have left already, because it reacts to the call that ended.
    if (call.state.callingState !== CallingState.LEFT) {
      await call.leave();
    }
  } catch (error) {
    console.warn('Could not leave the call', error);
  }
}

/** Sends the AI teacher to the call. `stop` also works while the teacher is still on its way. */
function startAgent(callId: string, getToken: () => Promise<string | null>) {
  async function requestSession() {
    const { sessionId } = await postToApi<{ sessionId: string }>(
      '/api/agent/start',
      await getToken(),
      { callId },
    );
    return sessionId;
  }
  const session = requestSession();

  async function stop() {
    const sessionId = await session.catch(() => null);
    if (!sessionId) {
      return;
    }
    try {
      await postToApi('/api/agent/stop', await getToken(), { callId, sessionId });
    } catch (error) {
      console.warn('Could not stop the AI teacher', error);
    }
  }

  return { session, stop };
}

/** Runs the audio call of one lesson. It starts by itself when the screen opens. The AI teacher joins and leaves with the user. */
export function useLessonCall(lessonId: string | undefined, languageCode: LanguageCode | null) {
  const { getToken } = useAuth();
  const { user } = useUser();
  const [call, setCall] = useState<Call | null>(null);
  const [status, setStatus] = useState<CallStatus>('idle');
  const [agentStatus, setAgentStatus] = useState<AgentStatus>('idle');
  const [isTalking, setIsTalking] = useState(false);
  const [captions, setCaptions] = useState(NO_CAPTIONS);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activeCall = useRef<Call | null>(null);
  const activeAgent = useRef<ReturnType<typeof startAgent> | null>(null);
  // Goes up on every start and end, so a start that was cancelled knows it has to stop.
  const attempt = useRef(0);
  const isHolding = useRef(false);
  // The teacher has to get the start and the end of talking in the right order.
  const talkEvents = useRef(Promise.resolve());

  const stopAgent = useCallback(() => {
    activeAgent.current?.stop();
    activeAgent.current = null;
    isHolding.current = false;
    setIsTalking(false);
    setAgentStatus('idle');
  }, []);

  // Follows changes that don't come from our buttons, such as a lost connection.
  useEffect(() => {
    if (!call) {
      return;
    }
    const callingState = call.state.callingState$.subscribe((state) => {
      if (state === CallingState.JOINED) {
        setStatus('joined');
      } else if (
        state === CallingState.RECONNECTING ||
        state === CallingState.MIGRATING ||
        state === CallingState.OFFLINE
      ) {
        setStatus('reconnecting');
      } else if (state === CallingState.RECONNECTING_FAILED) {
        activeCall.current = null;
        stopAgent();
        setStatus('error');
        setErrorMessage(CONNECTION_LOST_ERROR);
        closeCall(call);
      } else if (state === CallingState.LEFT && activeCall.current === call) {
        // We did not end it ourselves: the call was ended elsewhere, or Stream gave up on the connection.
        activeCall.current = null;
        stopAgent();
        if (call.state.endedAt) {
          setStatus('ended');
        } else {
          setStatus('error');
          setErrorMessage(CONNECTION_LOST_ERROR);
        }
      }
    });
    const participants = call.state.participants$.subscribe((people) => {
      if (activeCall.current !== call) {
        return;
      }
      const isTeacherHere = people.some(
        (person) => person.userId === AI_TEACHER_USER_ID && hasAudio(person),
      );
      setAgentStatus((current) => {
        if (isTeacherHere) {
          return 'connected';
        }
        // The teacher was here and left during the lesson.
        return current === 'connected' ? 'failed' : current;
      });
    });
    // Sent by vision-agent/agent.py, with everything the speaker has said so far in this turn.
    const stopCaptions = call.on('custom', ({ custom }) => {
      const { type, speaker, text } = custom;
      if (
        type === 'caption' &&
        (speaker === 'teacher' || speaker === 'student') &&
        typeof text === 'string'
      ) {
        setCaptions((current) => ({ ...current, [speaker]: text }));
      }
    });

    return () => {
      stopCaptions();
      callingState.unsubscribe();
      participants.unsubscribe();
    };
  }, [call, stopAgent]);

  // The server only confirms that the teacher is on its way, so it can still get lost.
  useEffect(() => {
    if (agentStatus !== 'connecting') {
      return;
    }
    const timeout = setTimeout(() => setAgentStatus('failed'), AGENT_JOIN_TIMEOUT_MS);
    return () => clearTimeout(timeout);
  }, [agentStatus]);

  const end = useCallback(async () => {
    attempt.current += 1;
    const callToClose = activeCall.current;
    activeCall.current = null;
    stopAgent();
    setErrorMessage(null);
    setStatus('ended');
    if (callToClose) {
      await closeCall(callToClose);
    }
  }, [stopAgent]);

  // Leaving the screen also ends the call. Switching tabs counts too, because the screen then stays mounted.
  useFocusEffect(
    useCallback(() => {
      return () => {
        end();
      };
    }, [end]),
  );

  async function start() {
    if (!user || !lessonId || !languageCode || activeCall.current) {
      return;
    }
    const thisAttempt = ++attempt.current;
    const isCancelled = () => attempt.current !== thisAttempt;

    setCall(null);
    setCaptions(NO_CAPTIONS);
    setErrorMessage(null);
    setStatus('loading');

    let newCall: Call | null = null;
    try {
      const userName = user.fullName ?? user.username ?? undefined;
      const created = await postToApi<CreatedCall>('/api/stream/call', await getToken(), {
        lessonId,
        languageCode,
        userName,
        userImage: user.imageUrl,
      });
      if (isCancelled()) {
        return;
      }

      setStatus('connecting');
      const client = getStreamClient(
        created.apiKey,
        { id: user.id, name: userName, image: user.imageUrl },
        async () => {
          const { token } = await postToApi<{ token: string }>(
            '/api/stream/token',
            await getToken(),
          );
          return token;
        },
      );
      newCall = client.call(created.callType, created.callId);
      activeCall.current = newCall;
      setCall(newCall);
      await newCall.join();
    } catch (error) {
      if (!isCancelled()) {
        console.warn('Could not start the lesson call', error);
        activeCall.current = null;
        setStatus('error');
        setErrorMessage(GENERIC_CALL_ERROR);
        if (newCall) {
          closeCall(newCall);
        }
      }
      return;
    }

    if (isCancelled()) {
      return;
    }
    try {
      // Asks for access now, and closes it again until the student holds the button.
      await newCall.microphone.enable();
      await newCall.microphone.disable();
    } catch (error) {
      console.warn('Could not turn on the microphone', error);
      if (!isCancelled()) {
        setErrorMessage(MIC_ERROR);
      }
    }

    // After the microphone question, so it does not cover the teacher's first words.
    if (isCancelled() || activeCall.current !== newCall) {
      return;
    }
    const agent = startAgent(newCall.id, getToken);
    activeAgent.current = agent;
    setAgentStatus('connecting');
    try {
      await agent.session;
    } catch (error) {
      console.warn('Could not start the AI teacher', error);
      if (activeAgent.current === agent) {
        setAgentStatus('failed');
      }
    }
  }

  const startOnOpen = useEffectEvent(start);
  const canStart = Boolean(user && lessonId && languageCode);

  useEffect(() => {
    if (!canStart) {
      return;
    }
    // Waits a moment, so a screen that closes right away does not start a call.
    const timeout = setTimeout(startOnOpen, 0);
    return () => clearTimeout(timeout);
  }, [canStart]);

  /** Returns the call, or null when nothing changed. */
  function setTalking(isOn: boolean) {
    const currentCall = activeCall.current;
    if (!currentCall || isHolding.current === isOn) {
      return null;
    }
    isHolding.current = isOn;
    setIsTalking(isOn);

    // The teacher goes quiet right away, so the microphone does not pick up their voice.
    const teacher = currentCall.state.participants.find(
      (person) => person.userId === AI_TEACHER_USER_ID,
    );
    teacher?.audioStream?.getAudioTracks().forEach((track) => {
      track.enabled = !isOn;
    });

    // Read in vision-agent/agent.py.
    talkEvents.current = talkEvents.current.then(async () => {
      try {
        await currentCall.sendCustomEvent({ type: 'talk', isOn });
      } catch (error) {
        console.warn('Could not tell the teacher that the student talks', error);
      }
    });
    return currentCall;
  }

  async function startTalking() {
    const currentCall = setTalking(true);
    if (!currentCall) {
      return;
    }
    setErrorMessage(null);
    setCaptions((current) => ({ ...current, student: null }));
    try {
      await currentCall.microphone.enable();
    } catch (error) {
      console.warn('Could not turn on the microphone', error);
      setErrorMessage(MIC_ERROR);
    }
  }

  async function stopTalking() {
    try {
      await setTalking(false)?.microphone.disable();
    } catch (error) {
      console.warn('Could not turn off the microphone', error);
    }
  }

  // The talk button disappears when the teacher is gone, so its release never arrives.
  const releaseButton = useEffectEvent(stopTalking);

  useEffect(() => {
    if (agentStatus === 'failed') {
      releaseButton();
    }
  }, [agentStatus]);

  return {
    call,
    status,
    agentStatus,
    isTalking,
    captions,
    errorMessage,
    start,
    startTalking,
    stopTalking,
    end,
  };
}
