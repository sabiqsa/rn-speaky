export type CallStatus =
  | 'idle'
  /** Our server is creating the call. */
  | 'loading'
  /** The app is joining the call. */
  | 'connecting'
  | 'joined'
  | 'reconnecting'
  | 'ended'
  | 'error';

/** The AI teacher's connection to the call, separate from the connection of the user. */
export type AgentStatus = 'idle' | 'connecting' | 'connected' | 'failed';

/** The last thing each speaker said, or null when they have not spoken yet. */
export type Captions = { teacher: string | null; student: string | null };
