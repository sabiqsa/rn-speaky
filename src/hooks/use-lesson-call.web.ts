import { useState } from 'react';

import type { AgentStatus, CallStatus, Captions } from '@/types/call';

/** The Stream React Native SDK does not run on web, so the web version only explains that. */
export function useLessonCall() {
  const [status, setStatus] = useState<CallStatus>('error');

  return {
    call: null,
    status,
    agentStatus: 'idle' as AgentStatus,
    isTalking: false,
    captions: { teacher: null, student: null } as Captions,
    errorMessage: status === 'error' ? 'Pelajaran audio hanya tersedia di aplikasi seluler.' : null,
    start: async () => setStatus('error'),
    startTalking: async () => {},
    stopTalking: async () => {},
    end: async () => setStatus('ended'),
  };
}
